import { BASKETS } from "@/data/baskets";
import { STOCKS } from "@/data/stocks";
import type { Basket } from "@/types/basket";
import type { AllocationItem, Stock } from "@/types/stock";

export type SearchHit = {
  id: string;
  kind: "basket" | "stock";
  title: string;
  caption: string;
  href: string;
  change: number;
  items: AllocationItem[];
};

const LIMIT = 5;

const NO_MATCH = 9;

// Lower is better: the name or ticker starts with the query, then a word in it does, then it appears anywhere,
// then only the extra text (description, tags) mentions it.
function rank(query: string, primary: string[], extra: string[] = []) {
  const names = primary.map((p) => p.toLowerCase());
  if (names.some((n) => n.startsWith(query))) return 0;
  if (names.some((n) => n.split(/[\s&·-]+/).some((w) => w.startsWith(query)))) return 1;
  if (names.some((n) => n.includes(query))) return 2;
  if (extra.some((e) => e.toLowerCase().includes(query))) return 3;
  return NO_MATCH;
}

// Matching items, best first, plus the best score so groups can be ordered too.
function best<T>(items: T[], score: (item: T) => number) {
  const ranked = items
    .map((item) => ({ item, score: score(item) }))
    .filter((r) => r.score < NO_MATCH)
    .sort((a, b) => a.score - b.score);
  return { items: ranked.map((r) => r.item), top: ranked[0]?.score ?? NO_MATCH };
}

function basketHit(b: Basket): SearchHit {
  return {
    id: `basket:${b.id}`,
    kind: "basket",
    title: b.name,
    caption: `Basket · ${b.allocation.length} stocks`,
    href: `/basket/${b.id}`,
    change: b.returnPct,
    items: b.allocation.slice(0, 3),
  };
}

function stockHit(s: Pick<Stock, "ticker" | "name" | "change">): SearchHit[] {
  const home = BASKETS.find((b) => b.allocation.some((a) => a.label === s.ticker));
  if (!home) return [];
  return [{
    id: `stock:${s.ticker}`,
    kind: "stock",
    title: s.name,
    caption: `${s.ticker} · in ${home.name}`,
    href: `/basket/${home.id}`,
    change: s.change,
    items: [{ label: s.ticker, weight: 100 }],
  }];
}

// Shown before you type: the most-held baskets, then today's biggest stock gainers.
export function trendingHits(count = 3): SearchHit[] {
  const baskets = [...BASKETS].sort((a, b) => b.holders - a.holders).slice(0, count).map(basketHit);
  const stocks = Object.values(STOCKS).sort((a, b) => b.change - a.change).flatMap(stockHit).slice(0, count);
  return [...baskets, ...stocks];
}

// Sync, in-memory search over the dummy catalog; swap for an API call later.
export function searchCatalog(raw: string): SearchHit[] {
  const query = raw.trim().toLowerCase();
  if (!query) return [];
  const basketMatches = best(BASKETS, (b) => rank(query, [b.name], [b.description, ...(b.tags ?? []).map((t) => t.label)]));
  const stockMatches = best(Object.values(STOCKS), (s) => rank(query, [s.ticker, s.name]));
  const baskets = basketMatches.items.slice(0, LIMIT).map(basketHit);
  const stocks = stockMatches.items.flatMap(stockHit).slice(0, LIMIT);
  // Whichever group has the closer match leads, e.g. "h" puts Robinhood (HOOD) above loose basket matches.
  return stockMatches.top < basketMatches.top ? [...stocks, ...baskets] : [...baskets, ...stocks];
}
