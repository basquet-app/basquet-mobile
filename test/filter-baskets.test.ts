import { BASKETS } from "@/data/baskets";
import { filterBaskets } from "@/features/baskets/filter-baskets";

const curated = (b: (typeof BASKETS)[number]) => Boolean(b.tags?.some((t) => t.label === "Curated"));

describe("Baskets tabs", () => {
  it("All shows every basket, best return first", () => {
    const returns = filterBaskets(BASKETS, "All", "best", "niabuilds").map((b) => b.returnPct);
    expect(returns).toHaveLength(BASKETS.length);
    expect(returns).toEqual([...returns].sort((a, b) => b - a));
  });

  it("Curated and Community split the list between them", () => {
    const c = filterBaskets(BASKETS, "Curated", "best", "niabuilds");
    const m = filterBaskets(BASKETS, "Community", "best", "niabuilds");
    expect(c.every(curated)).toBe(true);
    expect(m.some(curated)).toBe(false);
    expect(c.length + m.length).toBe(BASKETS.length);
  });

  it("Yours shows baskets you curate", () => {
    const yours = filterBaskets(BASKETS, "Yours", "best", "niabuilds");
    expect(yours.length).toBeGreaterThan(0);
    expect(yours.every((b) => b.curator.handle === "niabuilds")).toBe(true);
  });

  it("Trending ranks by holders, and A to Z sorts by name", () => {
    const holders = filterBaskets(BASKETS, "Trending", "name", "niabuilds").map((b) => b.holders);
    expect(holders).toEqual([...holders].sort((a, b) => b - a));
    const names = filterBaskets(BASKETS, "All", "name", "niabuilds").map((b) => b.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
