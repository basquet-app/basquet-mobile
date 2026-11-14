import type { VersionWeight, WeightPair } from "@/types/rebalance";

// Off target enough to point out on rows and the basket page (2%), matching the backend.
export const SHOW_DRIFT_BPS = 200;

export const pct = (bps: number) => `${Math.round(bps / 100)}%`;

// Today's mix against another set of weights (a maker's update), every stock from either side.
export function pairsAgainst(current: WeightPair[], target: VersionWeight[]): WeightPair[] {
  const tickers = [...new Set([...target.map((w) => w.ticker), ...current.map((w) => w.ticker)])];
  return tickers
    .map((ticker) => ({ ticker, actualBps: current.find((w) => w.ticker === ticker)?.actualBps ?? 0, targetBps: target.find((w) => w.ticker === ticker)?.weightBps ?? 0 }))
    .sort((a, b) => b.targetBps - a.targetBps || b.actualBps - a.actualBps);
}
