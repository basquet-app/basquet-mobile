import { pct } from "@/lib/drift";
import type { HeldPosition, WeightPair } from "@/types/rebalance";

type Update = NonNullable<HeldPosition["update"]>;

// The stock furthest from its target, for a sentence that says what actually moved.
const furthest = (rows: WeightPair[]) => rows.reduce((a, b) => (Math.abs(b.actualBps - b.targetBps) > Math.abs(a.actualBps - a.targetBps) ? b : a));

// Your shares now against the maker's new weights, every stock in either.
export function updateRows(current: WeightPair[], update: Update): WeightPair[] {
  const tickers = [...new Set([...current.map((r) => r.ticker), ...update.weights.map((w) => w.ticker)])];
  return tickers.map((ticker) => ({
    ticker,
    actualBps: current.find((r) => r.ticker === ticker)?.actualBps ?? 0,
    targetBps: update.weights.find((w) => w.ticker === ticker)?.weightBps ?? 0,
  }));
}

export function driftCopy(basketName: string, driftBps: number, rows: WeightPair[]) {
  const top = furthest(rows);
  return {
    title: `${basketName} drifted ${pct(driftBps)}`,
    body: `Prices moved, so ${top.ticker} is ${pct(top.actualBps)} of your basket instead of ${pct(top.targetBps)}. A rebalance trades it back to the weights.`,
  };
}

export function updateCopy(basketName: string, update: Update, rows: WeightPair[]) {
  const top = furthest(rows);
  const why = update.note ? `The maker says: “${update.note.trim().replace(/[.!?]+$/, "")}”.` : "The maker changed the weights.";
  return {
    title: `${basketName} has new weights`,
    body: `${why} ${top.ticker} is now ${pct(top.targetBps)} of the basket. Yours is ${pct(top.actualBps)}. Your basket keeps its mix until you rebalance.`,
  };
}
