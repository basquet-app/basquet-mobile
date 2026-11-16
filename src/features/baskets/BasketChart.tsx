import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { LineChartSkeleton } from "@/components/charts/LineChartSkeleton";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Delta } from "@/components/ui/Delta";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { changePct, formatUsd } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";

type BasketChartProps = { series: Record<string, number[] | undefined>; days?: Record<string, string[] | undefined>; boughtAt?: string | null };

// The point on or after the day you first bought, if that day is inside the range shown.
const boughtIndex = (days: string[] | undefined, boughtAt: string | null | undefined) => {
  if (!days?.length || !boughtAt) return -1;
  const day = boughtAt.slice(0, 10);
  return day < days[0] ? -1 : days.findIndex((d) => d >= day);
};

// Figma basket chart: the return and ranges on one row, then the line; scrubbing updates the return. On a basket you own, a
// "Bought" mark shows where you came in.
export function BasketChart({ series, days, boughtAt }: BasketChartProps) {
  const [range, setRange] = useState("1Y");
  const [index, setIndex] = useState<number | null>(null);
  const loaded = series[range];
  const values = loaded ?? [];
  const at = index ?? values.length - 1;
  const period = index == null ? `Past ${range}` : rangeLabels(range, values.length)[at];
  const bought = boughtIndex(days?.[range], boughtAt);
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between px-4">
        {loaded ? <Delta value={changePct(values.slice(0, at + 1))} size="lg" period={period} /> : <Skeleton line="section" className="w-36" />}
        <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} />
      </View>
      {loaded ? (
        <LineChart values={values} onScrub={setIndex} className="h-55" tip={formatUsd(values[values.length - 1] ?? 0)} labels={rangeLabels(range, values.length)} formatValue={formatUsd} down={changePct(values) < 0} mark={bought >= 0 ? { index: bought, label: "Bought" } : undefined} />
      ) : (
        <SkeletonGroup>
          <LineChartSkeleton className="h-55" />
        </SkeletonGroup>
      )}
    </View>
  );
}
