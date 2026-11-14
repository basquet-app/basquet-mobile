import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { LineChartSkeleton } from "@/components/charts/LineChartSkeleton";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { changePct, formatUsd } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";

// What your baskets are worth over time (cash left out, so deposits don't look like gains), tagged Invested so it isn't read as the total above.
export function BalanceChart({ series, current }: { series: Record<string, number[] | undefined>; current?: number }) {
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
        <LineChart values={values} tip={`Invested ${formatUsd(values[values.length - 1] ?? 0)}`} labels={young ? undefined : rangeLabels(range, values.length)} formatValue={formatUsd} down={changePct(values) < 0} />
      ) : (
        <SkeletonGroup>
          <LineChartSkeleton />
        </SkeletonGroup>
      )}
    </View>
  );
}
