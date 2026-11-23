import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { LineChartSkeleton } from "@/components/charts/LineChartSkeleton";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Delta } from "@/components/ui/Delta";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { changePct, formatUsd } from "@/lib/format";
import { rangeStart } from "@/lib/chart-ranges";
import { periodLabel, rangeLabels } from "@/lib/range-dates";
import { tradeMarks } from "@/lib/trade-marks";
import type { Trade } from "@/types/portfolio";

type BasketChartProps = {
  series: Record<string, number[] | undefined>;
  days?: Record<string, string[] | undefined>;
  trades?: Trade[];
  /** The live price shown above the chart, so the end tag never disagrees with it (history lags the quote). */
  last?: number;
};

// Figma basket chart: the return and ranges on one row, then the line; scrubbing updates the return. On a basket you've traded,
// small B, S and G badges mark your buys, sells and gifts received.
export function BasketChart({ series, days, trades, last }: BasketChartProps) {
  const [range, setRange] = useState("1Y");
  const [index, setIndex] = useState<number | null>(null);
  const loaded = series[range];
  const values = loaded ?? [];
  const at = index ?? values.length - 1;
  const labels = rangeLabels(range, values.length, undefined, undefined, days?.[range]);
  const period = index == null ? periodLabel(range, days?.[range]) : labels[at];
  const marks = tradeMarks(days?.[range], trades, rangeStart(range));
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between gap-2 px-4">
        {loaded ? <Delta value={changePct(values.slice(0, at + 1))} size="lg" period={period} className="shrink" oneLine /> : <Skeleton line="section" className="w-36" />}
        <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} />
      </View>
      {loaded ? (
        <LineChart values={values} onScrub={setIndex} className="h-55" tip={formatUsd(last ?? values[values.length - 1] ?? 0)} labels={labels} formatValue={formatUsd} down={changePct(values) < 0} marks={marks} />
      ) : (
        <SkeletonGroup>
          <LineChartSkeleton className="h-55" />
        </SkeletonGroup>
      )}
    </View>
  );
}
