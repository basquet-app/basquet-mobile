import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { LineChartSkeleton } from "@/components/charts/LineChartSkeleton";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { changePct, formatUsd } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";
import { rangeStart } from "@/lib/chart-ranges";
import { tradeMarks } from "@/lib/trade-marks";
import type { Trade } from "@/types/portfolio";

// Your whole balance over time, baskets plus cash, matching the total above it; deposits and withdrawals show as steps.
// The tag shows the latest value; B, S and G mark your buys, sells and gifts received.
type BalanceChartProps = { series: Record<string, number[] | undefined>; days?: Record<string, string[] | undefined>; trades?: Trade[]; current?: number };

export function BalanceChart({ series, days, trades, current }: BalanceChartProps) {
  const [range, setRange] = useState("1Y");
  const loaded = series[range];
  const history = loaded ?? [];
  // One point (or none) is not a chart: a new account shows a level line at today's value instead of a lone dot.
  const young = history.length < 2 && current != null;
  const values = young ? [current, current] : history;
  return (
    <View className="gap-4">
      <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} className="px-4" />
      {loaded ? (
        <LineChart values={values} tip={formatUsd(values[values.length - 1] ?? 0)} labels={young ? undefined : rangeLabels(range, values.length, undefined, undefined, days?.[range])} formatValue={formatUsd} down={changePct(values) < 0} marks={young ? [] : tradeMarks(days?.[range], trades, rangeStart(range))} />
      ) : (
        <SkeletonGroup>
          <LineChartSkeleton />
        </SkeletonGroup>
      )}
    </View>
  );
}
