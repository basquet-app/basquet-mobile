import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { changePct, formatUsd } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";

// The balance over time under the header, as on the web: ranges on top, then the chart with its value tag and dates.
export function BalanceChart({ series }: { series: Record<string, number[]> }) {
  const [range, setRange] = useState("1Y");
  const values = series[range] ?? [];
  return (
    <View className="gap-4">
      <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} className="px-4" />
      <LineChart values={values} tip={formatUsd(values[values.length - 1] ?? 0)} labels={rangeLabels(range, values.length)} formatValue={formatUsd} down={changePct(values) < 0} />
    </View>
  );
}
