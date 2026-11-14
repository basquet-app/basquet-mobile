import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { LineChartSkeleton } from "@/components/charts/LineChartSkeleton";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Delta } from "@/components/ui/Delta";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { changePct, formatUsd } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";

// Figma basket chart: the return and ranges on one row, then the line; scrubbing updates the return.
export function BasketChart({ series }: { series: Record<string, number[] | undefined> }) {
  const [range, setRange] = useState("1Y");
  const [index, setIndex] = useState<number | null>(null);
  const loaded = series[range];
  const values = loaded ?? [];
  const at = index ?? values.length - 1;
  const period = index == null ? `Past ${range}` : rangeLabels(range, values.length)[at];
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between px-4">
        {loaded ? <Delta value={changePct(values.slice(0, at + 1))} size="lg" period={period} /> : <Skeleton line="section" className="w-36" />}
        <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} />
      </View>
      {loaded ? (
        <LineChart values={values} onScrub={setIndex} className="h-55" tip={formatUsd(values[values.length - 1] ?? 0)} labels={rangeLabels(range, values.length)} formatValue={formatUsd} down={changePct(values) < 0} />
      ) : (
        <SkeletonGroup>
          <LineChartSkeleton className="h-55" />
        </SkeletonGroup>
      )}
    </View>
  );
}
