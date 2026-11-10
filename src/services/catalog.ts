import { allocation, BASKETS } from "@/data/baskets";
import { CHIP_RESULTS, SEARCH_TAGS, STOCKS } from "@/data/stocks";
import { fitToEnd, priceWalk, smoothWalk } from "@/data/walk";
import { hashString } from "@/lib/identity";
import type { Basket } from "@/types/basket";
import type { Stock, StockColor } from "@/types/stock";

// Sync over dummy data; swap for API calls later.
export function listBaskets(): Basket[] {
  return BASKETS;
}

export function getBasket(id: string): Basket | undefined {
  return BASKETS.find((b) => b.id === id);
}

export function listBasketsBy(handle: string): Basket[] {
  return BASKETS.filter((b) => b.curator.handle === handle);
}

export function getBasketByName(name: string): Basket | undefined {
  return BASKETS.find((b) => b.name === name);
}

// Most-held baskets first, skipping any the caller already owns.
export function listTrendingBaskets(limit: number, exclude: string[] = []): Basket[] {
  return BASKETS.filter((b) => !exclude.includes(b.id))
    .sort((a, b) => b.holders - a.holders)
    .slice(0, limit);
}

export function getBasketsByIds(ids: string[]): Basket[] {
  return ids.flatMap((id) => BASKETS.find((b) => b.id === id) ?? []);
}

export function getBasketStocks(basket: Basket): Stock[] {
  return basket.allocation.flatMap((item) => {
    const stock = STOCKS[item.label];
    return stock ? [{ ...stock, color: item.color ?? 1 }] : [];
  });
}

// Every stock for the basket picker, with the given tickers first.
export function listStockPool(first: string[]): Stock[] {
  const order = [...first, ...Object.keys(STOCKS).filter((t) => !first.includes(t))];
  return order.flatMap((ticker, i) => (STOCKS[ticker] ? [{ ...STOCKS[ticker], color: ((i % 6) + 1) as StockColor }] : []));
}

export function getBasketSeries(basket: Basket) {
  const seed = hashString(basket.id) % 97;
  const drift = basket.returnPct / 9000;
  const fit = (length: number, offset: number, share: number) => {
    const walk = smoothWalk(priceWalk(length, seed + offset, drift));
    return fitToEnd(walk, walk[0] * (1 + (basket.returnPct * share) / 100));
  };
  return { "1M": fit(30, 1, 1 / 12), "6M": fit(60, 2, 1 / 2), "1Y": fit(90, 3, 1) };
}

export function getBuilderSeed() {
  const items = allocation([["NVDA", 30], ["MSFT", 25], ["VRT", 20], ["ANET", 15], ["CEG", 10]]);
  const picked = items.map((s) => s.label);
  const suggested = CHIP_RESULTS.filter(([t]) => !picked.includes(t)).map(([t]) => t);
  return { items, pool: listStockPool(picked), suggested, tags: SEARCH_TAGS };
}

export function stockName(ticker: string) {
  return STOCKS[ticker]?.name ?? ticker;
}
