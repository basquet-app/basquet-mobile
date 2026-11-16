import { api, ApiError, setTokenGetter } from "@/api/client";

const fetchMock = jest.fn();
globalThis.fetch = fetchMock as unknown as typeof fetch;

const reply = (status: number, body: unknown) => ({ status, ok: status < 400, json: async () => body });

beforeEach(() => fetchMock.mockReset());

describe("api client", () => {
  it("sends the signed-in token, JSON body and idempotency key", async () => {
    setTokenGetter(async () => "tok");
    fetchMock.mockResolvedValue(reply(202, { order: { id: "o1" } }));
    await api("/orders", { method: "POST", body: { kind: "buy" }, idempotencyKey: "key-12345" });
    const [, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({ Authorization: "Bearer tok", "Content-Type": "application/json", "Idempotency-Key": "key-12345" });
    expect(JSON.parse(init.body)).toEqual({ kind: "buy" });
  });

  it("leaves out Authorization when signed out", async () => {
    setTokenGetter(async () => null);
    fetchMock.mockResolvedValue(reply(200, {}));
    await api("/baskets");
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBeUndefined();
  });

  it("throws the backend's code and message", async () => {
    fetchMock.mockResolvedValue(reply(422, { error: { code: "below_minimum", message: "Minimum is $5.00" } }));
    await expect(api("/orders")).rejects.toEqual(expect.objectContaining({ status: 422, code: "below_minimum", message: "Minimum is $5.00" }));
    await expect(api("/orders")).rejects.toBeInstanceOf(ApiError);
  });

  it("keeps the backend's extra fields, like which basket already exists", async () => {
    fetchMock.mockResolvedValue(reply(409, { error: { code: "basket_exists", message: "Chip Kings already has these stocks and weights", basketId: "chip-kings", basketName: "Chip Kings" } }));
    await expect(api("/baskets")).rejects.toEqual(expect.objectContaining({ code: "basket_exists", details: expect.objectContaining({ basketId: "chip-kings", basketName: "Chip Kings" }) }));
  });

  it("fails a response cut off mid-download instead of returning an empty answer", async () => {
    fetchMock.mockResolvedValue({ status: 200, ok: true, json: async () => Promise.reject(new SyntaxError("JSON Parse error")) });
    await expect(api("/baskets/x/holders")).rejects.toEqual(expect.objectContaining({ code: "incomplete_response" }));
  });
});
