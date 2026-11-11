import type { AllocationItem, Stock, StockColor } from "@/types/stock";

export const MAX_STOCKS = 10;
const NEW_STOCK_WEIGHT = 10;
const SEED_WEIGHTS = [35, 25, 20, 20];

// A starting split over the first few stocks, so there's something to edit.
export function seedDraft(pool: Stock[]): AllocationItem[] {
  return pool.slice(0, SEED_WEIGHTS.length).map((s, i) => ({ label: s.ticker, weight: SEED_WEIGHTS[i], color: s.color }));
}

export function addToDraft(items: AllocationItem[], stock: Stock): AllocationItem[] {
  if (items.length >= MAX_STOCKS || items.some((i) => i.label === stock.ticker)) return items;
  const color = (items.length < 6 ? items.length + 1 : "other") as StockColor;
  return [...items, { label: stock.ticker, weight: NEW_STOCK_WEIGHT, color }];
}

export function removeFromDraft(items: AllocationItem[], ticker: string) {
  return items.filter((i) => i.label !== ticker);
}

// Whole percents that always add up to 100: round down, then hand the leftover points to the biggest remainders.
export function toWeights(items: AllocationItem[]): { ticker: string; weight: number }[] {
  const total = items.reduce((sum, i) => sum + i.weight, 0) || 1;
  const exact = items.map((i) => (i.weight / total) * 100);
  const weights = exact.map(Math.floor);
  const order = exact.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
  const leftover = 100 - weights.reduce((s, w) => s + w, 0);
  for (let k = 0; k < leftover; k++) weights[order[k % order.length][1]]++;
  return items.map((i, n) => ({ ticker: i.label, weight: weights[n] }));
}

export function weightPct(items: AllocationItem[], item: AllocationItem) {
  return toWeights(items).find((w) => w.ticker === item.label)?.weight ?? 0;
}

// Change one stock's raw weight; percentages re-normalise across the basket.
export function nudgeWeight(items: AllocationItem[], ticker: string, delta: number): AllocationItem[] {
  return items.map((i) => (i.label === ticker ? { ...i, weight: Math.max(5, i.weight + delta) } : i));
}
