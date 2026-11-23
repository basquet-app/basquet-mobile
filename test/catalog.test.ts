import { basketStocks, basketsBy, basketsByIds, trendingBaskets } from "@/services/catalog";
import type { Basket } from "@/types/basket";

const basket = (id: string, handle: string, holders: number): Basket => ({
  id,
  name: id,
  description: "",
  curator: { name: handle, handle },
  allocation: [
    { label: "NVDA", weight: 60 },
    { label: "MU", weight: 40 },
  ],
  returnPct: 0,
  period: "1Y",
  spark: [],
  holders,
  minAmount: 5,
});

const BASKETS = [basket("chips", "basquet", 10), basket("tech", "leo", 50), basket("grid", "basquet", 30)];

describe("catalog helpers", () => {
  it("finds a curator's baskets", () => {
    expect(basketsBy(BASKETS, "basquet").map((b) => b.id)).toEqual(["chips", "grid"]);
  });

  it("keeps the order of the ids asked for and skips unknown ones", () => {
    expect(basketsByIds(BASKETS, ["grid", "nope", "chips"]).map((b) => b.id)).toEqual(["grid", "chips"]);
  });

  it("ranks trending by holders and leaves out ones you own", () => {
    expect(trendingBaskets(BASKETS, 2, ["tech"]).map((b) => b.id)).toEqual(["grid", "chips"]);
  });

  it("pins Basket of the week first in trending, however few hold it", () => {
    const pinned = BASKETS.map((b) => (b.id === "chips" ? { ...b, featured: true } : b));
    expect(trendingBaskets(pinned, 2).map((b) => b.id)[0]).toBe("chips");
  });

  it("joins a basket's stocks with today's prices and skips ones without a price", () => {
    const stocks = { NVDA: { ticker: "NVDA", name: "NVIDIA", price: 182.4, change: 2.3, color: 1 as const } };
    expect(basketStocks(BASKETS[0]!, stocks)).toEqual([{ ...stocks.NVDA, color: 1 }]);
  });
});
