import type { WeightPair } from "@/types/rebalance";

export type PreviewTrade = { ticker: string; side: "sell" | "buy"; amount: number };

// Matches the backend: swaps under $1 aren't placed, except selling all of a stock the target dropped.
const MIN_LEG = 1;

// What a rebalance will roughly trade, worked out like the backend does: sell each stock's excess over target,
// then spread what that raises over the stocks below target by how far short each is. Prices move, so it's "about".
export function rebalancePreview(rows: WeightPair[], value: number): PreviewTrade[] {
  const sells = rows.flatMap((r): PreviewTrade[] => {
    const held = (value * r.actualBps) / 10_000;
    if (r.targetBps === 0) return held > 0 ? [{ ticker: r.ticker, side: "sell", amount: held }] : [];
    const excess = held - (value * r.targetBps) / 10_000;
    return excess >= MIN_LEG ? [{ ticker: r.ticker, side: "sell", amount: excess }] : [];
  });
  const raised = sells.reduce((sum, s) => sum + s.amount, 0);
  const short = rows.map((r) => ({ ticker: r.ticker, gap: Math.max(0, (value * (r.targetBps - r.actualBps)) / 10_000) })).filter((s) => s.gap > 0);
  const gaps = short.reduce((sum, s) => sum + s.gap, 0);
  const buys: PreviewTrade[] = raised > 0 && gaps > 0 ? short.map((s) => ({ ticker: s.ticker, side: "buy", amount: (raised * s.gap) / gaps })) : [];
  return [...sells, ...buys];
}

// "sell about $13.14 of NVDA and buy about $13.14 of MU" (or "sold … bought" once done), for the warning and the success message.
export function describeTrades(trades: PreviewTrade[], money: (n: number) => string, done = false) {
  const part = (side: PreviewTrade["side"]) =>
    trades
      .filter((t) => t.side === side)
      .map((t) => `about ${money(t.amount)} of ${t.ticker}`)
      .join(", ");
  const sold = part("sell");
  const bought = part("buy");
  return [sold && `${done ? "sold" : "sell"} ${sold}`, bought && `${done ? "bought" : "buy"} ${bought}`].filter(Boolean).join(" and ");
}
