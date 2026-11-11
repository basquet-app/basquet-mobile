import { api } from "@/api/client";
import { toActivity } from "@/api/mappers";
import { apiOr, errorCode } from "@/api/optional";
import { activityQuery } from "@/services/activity";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const ITEM = { id: "a1", kind: "buy" as const, title: "Bought Chip Kings", detail: "Recurring", amount: "25.00", href: "/basket/chip-kings", createdAt: new Date().toISOString() };

beforeEach(() => mockApi.mockReset());

describe("optional endpoints", () => {
  it("answers the fallback when the endpoint isn't there yet", async () => {
    mockApi.mockRejectedValue({ status: 404, code: "not_found" });
    await expect(apiOr("/activity", { items: [] })).resolves.toEqual({ items: [] });
  });

  it("still throws other errors", async () => {
    mockApi.mockRejectedValue({ status: 500, code: "error" });
    await expect(apiOr("/activity", { items: [] })).rejects.toEqual({ status: 500, code: "error" });
    expect(errorCode({ status: 403, code: "not_eligible" })).toBe("not_eligible");
  });
});

describe("activity", () => {
  it("maps a row to an icon, a detail with the time, an amount and a link", () => {
    expect(toActivity(ITEM)).toEqual({ id: "a1", icon: "plus", title: "Bought Chip Kings", detail: "Recurring · now", amount: 25, href: "/basket/chip-kings" });
    expect(toActivity({ ...ITEM, kind: "deposit", detail: "", amount: null, href: null })).toMatchObject({ icon: "arrow-down-left", detail: "now", amount: undefined, href: undefined });
  });

  it("is empty when the backend has no activity endpoint", async () => {
    mockApi.mockRejectedValue({ status: 404 });
    await expect(activityQuery.queryFn()).resolves.toEqual([]);
    mockApi.mockResolvedValue({ items: [ITEM] });
    await expect(activityQuery.queryFn()).resolves.toHaveLength(1);
  });
});
