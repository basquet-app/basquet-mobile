import { api } from "@/api/client";
import { onrampUrl } from "@/services/onramp";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

beforeEach(() => mockApi.mockReset());

describe("on-ramp", () => {
  it("asks for a Coinbase link for the amount", async () => {
    mockApi.mockResolvedValue({ url: "https://pay.coinbase.com/buy?x=1" });
    await expect(onrampUrl(100)).resolves.toBe("https://pay.coinbase.com/buy?x=1");
    expect(mockApi).toHaveBeenCalledWith("/onramp/session", { method: "POST", body: { amount: "100.00" } });
  });

  it("falls back (null) when the on-ramp isn't set up or deployed, and throws anything else", async () => {
    mockApi.mockRejectedValueOnce({ status: 503, code: "onramp_unavailable" });
    await expect(onrampUrl(25)).resolves.toBeNull();
    mockApi.mockRejectedValueOnce({ status: 404, code: "not_found" });
    await expect(onrampUrl(25)).resolves.toBeNull();
    mockApi.mockRejectedValueOnce({ status: 500, code: "error" });
    await expect(onrampUrl(25)).rejects.toMatchObject({ status: 500 });
  });
});
