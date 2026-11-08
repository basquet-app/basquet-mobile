import type { AllocationItem, Stock, StockColor } from "@/types/stock";

// What the builder is editing: name, description, visibility and the picked stocks with weights.
export type Draft = {
  name: string;
  description: string;
  isPublic: boolean;
  items: AllocationItem[];
};


export const MAX_STOCKS = 10;
const NEW_STOCK_WEIGHT = 10;

export function addToDraft(items: AllocationItem[], stock: Stock): AllocationItem[] {
  if (items.length >= MAX_STOCKS || items.some((i) => i.label === stock.ticker)) return items;
  const color = (items.length < 6 ? items.length + 1 : "other") as StockColor;
  return [...items, { label: stock.ticker, weight: NEW_STOCK_WEIGHT, color }];
}

export function removeFromDraft(items: AllocationItem[], ticker: string) {
  return items.filter((i) => i.label !== ticker);
}

export function weightPct(items: AllocationItem[], item: AllocationItem) {
  const total = items.reduce((sum, i) => sum + i.weight, 0) || 1;
  return Math.round((item.weight / total) * 100);
}

// Change one stock's raw weight; percentages re-normalise across the basket.
export function nudgeWeight(items: AllocationItem[], ticker: string, delta: number): AllocationItem[] {
  return items.map((i) => (i.label === ticker ? { ...i, weight: Math.max(5, i.weight + delta) } : i));
}
