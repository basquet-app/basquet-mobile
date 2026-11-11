import { allocation } from "@/data/baskets";
import { CHIP_RESULTS, SEARCH_TAGS, STOCKS } from "@/data/stocks";
import type { Stock, StockColor } from "@/types/stock";

// Build a basket still runs on local data: the backend has no endpoint to save a basket yet.

// Every stock for the basket picker, with the given tickers first.
export function listStockPool(first: string[]): Stock[] {
  const order = [...first, ...Object.keys(STOCKS).filter((t) => !first.includes(t))];
  return order.flatMap((ticker, i) => (STOCKS[ticker] ? [{ ...STOCKS[ticker], color: ((i % 6) + 1) as StockColor }] : []));
}

export function getBuilderSeed() {
  const items = allocation([["NVDA", 35], ["MSFT", 25], ["GOOGL", 20], ["MU", 20]]);
  const picked = items.map((s) => s.label);
  const suggested = CHIP_RESULTS.filter(([t]) => !picked.includes(t)).map(([t]) => t);
  return { items, pool: listStockPool(picked), suggested, tags: SEARCH_TAGS };
}

export function builderStockName(ticker: string) {
  return STOCKS[ticker]?.name ?? ticker;
}
