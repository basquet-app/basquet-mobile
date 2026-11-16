import type { Trade } from "@/types/portfolio";

export type ChartMark = { index: number; label: string; tone: Trade["side"] };

const LABELS: Record<Trade["side"], string> = { buy: "B", sell: "S", gift: "G" };

// Each trade on the point for its day (or the next one shown), if inside the range; one mark per side per point at most.
// On 1H and 1D the points are times, so the trade's time places it. `from` is when the range starts: a trade after it but before the
// first point (prices only started being kept part way through) sits on the first point instead of being dropped.
export function tradeMarks(days: string[] | undefined, trades: Trade[] | undefined, from?: string): ChartMark[] {
  if (!days?.length || !trades?.length) return [];
  const timed = days[0].length > 10;
  const seen = new Set<string>();
  return trades.flatMap((t) => {
    const when = timed ? t.at : t.day;
    if (!when) return [];
    // A trade after the last close (today, before tonight's price) sits on the last point.
    const found = days.findIndex((d) => d >= when);
    const early = when < days[0];
    const index = early ? (from && when >= from ? 0 : -1) : found < 0 ? days.length - 1 : found;
    const key = `${index}-${t.side}`;
    if (index < 0 || seen.has(key)) return [];
    seen.add(key);
    return [{ index, label: LABELS[t.side], tone: t.side }];
  });
}

// Marks closer than `gap` pixels (trades on neighbouring days of a long range) join one group at the latest of them, keeping one
// mark per side, so they sit side by side instead of piling up.
export function groupMarks(marks: ChartMark[], xOf: (index: number) => number | undefined, gap: number): ChartMark[] {
  const sorted = [...marks].sort((a, b) => a.index - b.index);
  const groups: ChartMark[][] = [];
  for (const m of sorted) {
    const x = xOf(m.index);
    if (x === undefined) continue;
    const last = groups.at(-1);
    const lastX = last ? xOf(last[0].index) : undefined;
    if (last && lastX !== undefined && x - lastX < gap) last.push(m);
    else groups.push([m]);
  }
  return groups.flatMap((g) => {
    const anchor = g[g.length - 1].index;
    const sides = [...new Set(g.map((m) => m.tone))];
    return sides.map((tone) => ({ index: anchor, label: g.find((m) => m.tone === tone)?.label ?? "", tone }));
  });
}
