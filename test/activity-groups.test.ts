import { toActivity } from "@/api/mappers";
import { clockTime, dateTime, dayLabel, groupByDay, matchesFilter } from "@/lib/activity-groups";
import type { ActivityDto } from "@/api/types";

const NOW = new Date(2026, 10, 21, 9, 30);
const at = (y: number, m: number, d: number, h = 12, min = 0) => new Date(y, m, d, h, min).toISOString();
const row = (kind: ActivityDto["kind"], createdAt: string) => toActivity({ id: `${kind}:${createdAt}`, kind, title: kind, detail: "Completed", amount: "1.00", href: null, createdAt });

describe("activity days", () => {
  it("labels today, yesterday, this year and earlier years", () => {
    expect(dayLabel(at(2026, 10, 21, 0, 1), NOW)).toBe("Today");
    expect(dayLabel(at(2026, 10, 20, 23, 59), NOW)).toBe("Yesterday");
    expect(dayLabel(at(2026, 10, 18), NOW)).toBe("Nov 18");
    expect(dayLabel(at(2025, 11, 31), NOW)).toBe("Dec 31, 2025");
  });

  it("crosses a month boundary for yesterday", () => {
    expect(dayLabel(at(2026, 10, 30, 22), new Date(2026, 11, 1, 8))).toBe("Yesterday");
  });

  it("writes clock times and detail dates", () => {
    expect(clockTime(at(2026, 10, 21, 0, 5))).toBe("12:05 AM");
    expect(clockTime(at(2026, 10, 21, 14, 14))).toBe("2:14 PM");
    expect(dateTime(at(2026, 10, 21, 14, 14), NOW)).toBe("Nov 21, 2:14 PM");
    expect(dateTime(at(2025, 0, 3, 9, 0), NOW)).toBe("Jan 3, 2025, 9:00 AM");
  });

  it("groups newest-first rows by day, keeping their order", () => {
    const items = [row("buy", at(2026, 10, 21, 9)), row("deposit", at(2026, 10, 21, 8)), row("sell", at(2026, 10, 20)), row("withdrawal", at(2026, 10, 18))];
    expect(groupByDay(items, NOW).map((g) => [g.label, g.items.map((i) => i.kind)])).toEqual([
      ["Today", ["buy", "deposit"]],
      ["Yesterday", ["sell"]],
      ["Nov 18", ["withdrawal"]],
    ]);
  });
});

describe("activity filters", () => {
  it("matches each chip to its kinds, with rebalances only under All", () => {
    const rebalance = row("rebalance", at(2026, 10, 21));
    expect(matchesFilter(rebalance, "All")).toBe(true);
    expect(["Buys", "Sells", "Gifts", "Deposits", "Withdrawals"].some((f) => matchesFilter(rebalance, f as never))).toBe(false);
    expect(matchesFilter(row("gift_claimed", at(2026, 10, 21)), "Gifts")).toBe(true);
    expect(matchesFilter(row("sell", at(2026, 10, 21)), "Sells")).toBe(true);
    expect(matchesFilter(row("buy", at(2026, 10, 21)), "Sells")).toBe(false);
  });
});
