import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { LineChartSkeleton } from "@/components/charts/LineChartSkeleton";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Delta } from "@/components/ui/Delta";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { changePct, formatUsd } from "@/lib/format";
import { pastLabel } from "@/lib/chart-ranges";
import { rangeLabels } from "@/lib/range-dates";

type Trade = { day: string; side: "buy" | "sell"; at?: string };
type BasketChartProps = { series: Record<string, number[] | undefined>; days?: Record<string, string[] | undefined>; trades?: Trade[] };

// Each trade on the point for its day (or the next one shown), if inside the range; one B and one S per point at most.
// On 1H and 1D the points are times, so the trade's time places it.
function tradeMarks(days: string[] | undefined, trades: Trade[] | undefined) {
  if (!days?.length || !trades?.length) return [];
  const timed = days[0].length > 10;
  const seen = new Set<string>();
  return trades.flatMap((t) => {
    const when = timed ? t.at : t.day;
    if (!when) return [];
    // A trade after the last close (today, before tonight's price) sits on the last point.
    const found = days.findIndex((d) => d >= when);
    const index = when < days[0] ? -1 : found < 0 ? days.length - 1 : found;
    const key = `${index}-${t.side}`;
    if (index < 0 || seen.has(key)) return [];
    seen.add(key);
    return [{ index, label: t.side === "buy" ? "B" : "S", down: t.side === "sell" }];
  });
}

// Figma basket chart: the return and ranges on one row, then the line; scrubbing updates the return. On a basket you've traded,
// small B and S badges mark your buys and sells.
export function BasketChart({ series, days, trades }: BasketChartProps) {
  const [range, setRange] = useState("1Y");
  const [index, setIndex] = useState<number | null>(null);
  const loaded = series[range];
  const values = loaded ?? [];
  const at = index ?? values.length - 1;
  const labels = rangeLabels(range, values.length, undefined, undefined, days?.[range]);
  const period = index == null ? pastLabel(range) : labels[at];
  const marks = tradeMarks(days?.[range], trades);
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between px-4">
        {loaded ? <Delta value={changePct(values.slice(0, at + 1))} size="lg" period={period} /> : <Skeleton line="section" className="w-36" />}
        <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} />
      </View>
      {loaded ? (
        <LineChart values={values} onScrub={setIndex} className="h-55" tip={formatUsd(values[values.length - 1] ?? 0)} labels={labels} formatValue={formatUsd} down={changePct(values) < 0} marks={marks} />
      ) : (
        <SkeletonGroup>
          <LineChartSkeleton className="h-55" />
        </SkeletonGroup>
      )}
    </View>
  );
}
