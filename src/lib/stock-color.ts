import type { StockColor } from "@/types/stock";
import { hashString } from "./identity";

export function stockColor(ticker: string, color?: StockColor): StockColor {
  if (color === "other") return "other";
  if (color) return color;
  return ((hashString(ticker) % 6) + 1) as StockColor;
}

export function colorAt(index: number, color?: StockColor): StockColor {
  return color ?? (((index % 6) + 1) as StockColor);
}
