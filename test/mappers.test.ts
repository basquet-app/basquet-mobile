import { toBasket, toMoney, toNotification, toRecurring } from "@/api/mappers";
import { timeAgo } from "@/lib/time-ago";

const NOW = new Date("2026-11-11T12:00:00Z").getTime();
const ago = (minutes: number) => new Date(NOW - minutes * 60_000).toISOString();

describe("time ago", () => {
  it("shortens recent times and dates older ones", () => {
    expect(timeAgo(ago(0), NOW)).toBe("now");
    expect(timeAgo(ago(5), NOW)).toBe("5m");
    expect(timeAgo(ago(180), NOW)).toBe("3h");
    expect(timeAgo(ago(60 * 24 * 2), NOW)).toBe("2d");
    expect(timeAgo("2026-10-04T12:00:00Z", NOW)).toBe("Oct 4");
  });
});

describe("mappers", () => {
  it("turns money strings into numbers and treats missing as zero", () => {
    expect(toMoney("25.50")).toBe(25.5);
    expect(toMoney(null)).toBe(0);
  });

  it("gives a basket with no curator a placeholder and a numeric minimum", () => {
    const b = toBasket({ id: "x", name: "X", description: "", curator: null, allocation: [], returnPct: 1, period: "1Y", tags: [], spark: [], holders: 0, minAmount: "5.00" });
    expect(b.curator.name).toBe("Someone");
    expect(b.minAmount).toBe(5);
  });

  it("falls back to the bell for icons the app doesn't draw", () => {
    const n = toNotification({ id: "n", icon: "not-an-icon", title: "t", body: "b", href: "/", createdAt: new Date().toISOString(), unread: true });
    expect(n.icon).toBe("bell");
    expect(n.when).toBe("today");
  });

  it("describes a recurring buy and whether it's paused", () => {
    const r = toRecurring({ id: "r", basketId: "chips", amount: "25.00", cadence: "weekly", status: "paused", nextRunAt: "2026-11-16T09:00:00Z", buys: 3, lastError: null });
    expect(r).toMatchObject({ amount: 25, cadence: "every week", paused: true, buys: 3 });
  });
});
