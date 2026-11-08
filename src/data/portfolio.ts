import type { Portfolio } from "@/types/portfolio";
import type { Holding } from "@/types/stock";
import { allocation } from "./baskets";
import { fitToEnd, priceWalk } from "./walk";

export const PORTFOLIO: Portfolio = {
  value: 24087.83,
  change: 4511.65,
  changePct: 18.73,
  balance: 140.5,
  positions: [
    { basketId: "chip-kings", value: 12480.2, returnPct: 38.2, weight: 52 },
    { basketId: "coffee-and-code", value: 6903.4, returnPct: -4.12, weight: 29 },
    { basketId: "big-tech-seven", value: 4704.23, returnPct: 24.6, weight: 19 },
  ],
  activity: [
    { id: "a1", icon: "plus", title: "Bought Chip Kings", detail: "Today · $25.00 · Recurring" },
    { id: "a2", icon: "gift", title: "Gift sent to @leowatches", detail: "Yesterday · $25.00 · Waiting to claim" },
    { id: "a3", icon: "arrow-down-left", title: "Added funds", detail: "Nov 4 · $100.00 · Apple Pay" },
    { id: "a4", icon: "swap", title: "Rebalanced Coffee & Code", detail: "Nov 1 · 4 trades · Gas-free" },
  ],
  recurring: [{ id: "r1", basketId: "chip-kings", amount: 25, cadence: "every Monday", nextBuy: "Mon, Nov 10", buys: 12 }],
};

export const EXPOSURE = allocation([["NVDA", 24], ["MSFT", 14], ["TSM", 12], ["AAPL", 11], ["AVGO", 9], ["Other", 30]]).map(
  (item, i) => (i === 5 ? { ...item, color: "other" as const } : item),
);

export const PORTFOLIO_SERIES = {
  "1M": fitToEnd(priceWalk(30, 3, 0.002, 23200), PORTFOLIO.value),
  "6M": fitToEnd(priceWalk(60, 9, 0.0028, 20800), PORTFOLIO.value),
  "1Y": fitToEnd(priceWalk(80, 7, 0.0035, 19500), PORTFOLIO.value),
  ALL: fitToEnd(priceWalk(100, 13, 0.003, 15000), PORTFOLIO.value),
};

export const HOLDINGS: Holding[] = [
  { ticker: "NVDA", name: "NVIDIA", color: 1, shares: 24.312, price: 182.4, change: 2.31 },
  { ticker: "TSM", name: "Taiwan Semiconductor", color: 2, shares: 12.807, price: 214.07, change: -0.84 },
  { ticker: "AVGO", name: "Broadcom", color: 3, shares: 6.552, price: 341.9, change: 1.12 },
];
