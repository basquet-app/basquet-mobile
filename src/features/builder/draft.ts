import type { AllocationItem, Stock, StockColor } from "@/types/stock";

export const MAX_STOCKS = 10;

// Splits `total` whole percent points in proportion to `weights`, each at least 1: round down, hand leftovers to the biggest
// remainders, and if the minimum of 1 overshoots, take the extra back from the largest.
function share(weights: number[], total: number): number[] {
  const sum = weights.reduce((s, w) => s + w, 0);
  const exact = weights.map((w) => (sum ? w / sum : 1 / weights.length) * total);
  const out = exact.map((v) => Math.max(1, Math.floor(v)));
  const order = exact.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
  let diff = total - out.reduce((s, w) => s + w, 0);
  for (let k = 0; diff > 0; k++, diff--) out[order[k % order.length]]++;
  for (; diff < 0; diff++) out[out.indexOf(Math.max(...out))]--;
  return out;
}

const normalize = (items: AllocationItem[]) => {
  const weights = share(items.map((i) => i.weight), 100);
  return items.map((i, n) => ({ ...i, weight: weights[n] }));
};

// Sets one stock to exactly `pct` (any whole number that leaves at least 1% for each other stock); the others share the rest
// in the same proportions as before, so the total is always 100.
export function setWeight(items: AllocationItem[], ticker: string, pct: number): AllocationItem[] {
  if (items.length < 2) return items.map((i) => ({ ...i, weight: 100 }));
  const own = Math.min(100 - (items.length - 1), Math.max(1, Math.round(pct) || 1));
  const rest = share(items.filter((i) => i.label !== ticker).map((i) => i.weight), 100 - own);
  let k = 0;
  return items.map((i) => ({ ...i, weight: i.label === ticker ? own : rest[k++] }));
}

// A new stock starts at an equal share; the stocks already in keep their proportions.
export function addToDraft(items: AllocationItem[], stock: Stock): AllocationItem[] {
  if (items.length >= MAX_STOCKS || items.some((i) => i.label === stock.ticker)) return items;
  const color = (items.length < 6 ? items.length + 1 : "other") as StockColor;
  const next = [...items, { label: stock.ticker, weight: 0, color }];
  return setWeight(next, stock.ticker, 100 / next.length);
}

export function removeFromDraft(items: AllocationItem[], ticker: string) {
  const rest = items.filter((i) => i.label !== ticker);
  return rest.length ? normalize(rest) : rest;
}

// The weights to save: whole percents that add up to 100.
export function toWeights(items: AllocationItem[]): { ticker: string; weight: number }[] {
  if (!items.length) return [];
  return normalize(items).map((i) => ({ ticker: i.label, weight: i.weight }));
}

export function weightPct(items: AllocationItem[], item: AllocationItem) {
  return toWeights(items).find((w) => w.ticker === item.label)?.weight ?? 0;
}
