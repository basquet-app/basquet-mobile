import { getBasketsByIds, listBasketsBy } from "@/services/catalog";
import { todaysMovers } from "@/services/portfolio";
import { friendsHolding, getPerson, listBasketIdsHeldBy, listLiveTrades, listPeopleByHandle, listPostsBy } from "@/services/social";

const minutes = (time: string) => parseInt(time, 10) * ({ m: 1, h: 60, d: 1440, w: 10080 } as Record<string, number>)[time.slice(-1)]!;

describe("people", () => {
  it("finds people by handle and returns nothing for strangers", () => {
    expect(getPerson("leowatches")?.name).toBe("Leo Park");
    expect(getPerson("nobody")).toBeUndefined();
  });

  it("lists people in the order asked and drops unknown handles", () => {
    expect(listPeopleByHandle(["sofiainvests", "nobody", "amabuilds"]).map((p) => p.handle)).toEqual(["sofiainvests", "amabuilds"]);
  });

  it("lists only that person's posts and the baskets they curate", () => {
    expect(listPostsBy("leowatches").every((p) => p.author.handle === "leowatches")).toBe(true);
    const made = listBasketsBy("basquet");
    expect(made.length).toBeGreaterThan(0);
    expect(made.every((b) => b.curator.handle === "basquet")).toBe(true);
  });

  it("links what a person holds to who holds each basket", () => {
    for (const id of listBasketIdsHeldBy("rohanbuys")) expect(friendsHolding(id).some((p) => p.handle === "rohanbuys")).toBe(true);
    expect(friendsHolding("no-such-basket")).toEqual([]);
  });
});

describe("Live trades on Home", () => {
  it("shows other people's basket buys and copies only, newest first", () => {
    const trades = listLiveTrades(10);
    expect(trades.length).toBeGreaterThan(0);
    for (const t of trades) {
      expect(t.author.handle).not.toBe("niabuilds");
      expect(t.action).not.toBe("Sold");
      expect(t.subject.type).toBe("basket");
    }
    const ages = trades.map((t) => minutes(t.time));
    expect(ages).toEqual([...ages].sort((a, b) => a - b));
  });

  it("respects the limit", () => {
    expect(listLiveTrades(2)).toHaveLength(2);
  });
});

describe("today's movers", () => {
  it("lists each stock once, biggest swing first", () => {
    const movers = todaysMovers(4);
    expect(new Set(movers.map((s) => s.ticker)).size).toBe(movers.length);
    const swings = movers.map((s) => Math.abs(s.change));
    expect(swings).toEqual([...swings].sort((a, b) => b - a));
  });

  it("finds baskets by id and skips missing ones", () => {
    expect(getBasketsByIds(["chip-kings", "nope"]).map((b) => b.id)).toEqual(["chip-kings"]);
  });
});
