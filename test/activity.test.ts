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
  it("maps a row to an icon, a status line with the clock time, an amount and a link", () => {
    const row = toActivity(ITEM);
    expect(row).toMatchObject({ id: "a1", kind: "buy", icon: "plus", title: "Bought Chip Kings", amount: 25, href: "/basket/chip-kings", incoming: false, pending: false });
    expect(row.detail).toMatch(/^Recurring · \d{1,2}:\d{2} (AM|PM)$/);
    // "Completed" is said by the row already; a card deposit says where it came from, with a +.
    expect(toActivity({ ...ITEM, detail: "Completed" }).detail).toMatch(/^\d{1,2}:\d{2} (AM|PM)$/);
    expect(toActivity({ ...ITEM, kind: "deposit", detail: "USDC", source: "card", amount: "50.00", href: null })).toMatchObject({ icon: "deposit", incoming: true, href: undefined, source: "card" });
    expect(toActivity({ ...ITEM, kind: "deposit", detail: "USDC", source: "card" }).detail).toMatch(/^Card · /);
    expect(toActivity({ ...ITEM, detail: "Processing" })).toMatchObject({ pending: true, failed: false });
    expect(toActivity({ ...ITEM, detail: "Failed: no liquidity" })).toMatchObject({ pending: false, failed: true });
    expect(toActivity({ ...ITEM, kind: "gift_received" }).incoming).toBe(false);
    expect(toActivity({ ...ITEM, kind: "gift_claimed" }).incoming).toBe(true);
    expect(toActivity({ ...ITEM, txHash: "0xabc" }).txUrl).toBe("https://basescan.org/tx/0xabc");
  });

  it("is empty when the backend has no activity endpoint", async () => {
    mockApi.mockRejectedValue({ status: 404 });
    await expect(activityQuery.queryFn()).resolves.toEqual([]);
    mockApi.mockResolvedValue({ items: [ITEM] });
    await expect(activityQuery.queryFn()).resolves.toHaveLength(1);
  });
});
