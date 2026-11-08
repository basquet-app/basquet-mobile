import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Delta } from "@/components/ui/Delta";
import { changePct, formatUsd } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";

// Figma basket chart: the return and ranges on one row, then the line; scrubbing updates the return.
export function BasketChart({ series }: { series: Record<string, number[]> }) {
  const [range, setRange] = useState("1Y");
  const [index, setIndex] = useState<number | null>(null);
  const values = series[range] ?? [];
  const at = index ?? values.length - 1;
  const period = index == null ? `Past ${range}` : rangeLabels(range, values.length)[at];
  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between px-4">
        <Delta value={changePct(values.slice(0, at + 1))} size="lg" period={period} />
        <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} />
      </View>
      <LineChart values={values} onScrub={setIndex} className="h-55" tip={formatUsd(values[values.length - 1] ?? 0)} labels={rangeLabels(range, values.length)} formatValue={formatUsd} down={changePct(values) < 0} />
    </View>
  );
}
