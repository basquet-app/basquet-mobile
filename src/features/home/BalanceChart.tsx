import { useState } from "react";
import { View } from "react-native";
import { LineChart } from "@/components/charts/LineChart";
import { SegmentedControl } from "@/components/forms/SegmentedControl";

// The balance over time under the header (added on the web after the Figma pass), with its ranges.
export function BalanceChart({ series }: { series: Record<string, number[]> }) {
  const [range, setRange] = useState("1Y");
  return (
    <View className="gap-3">
      <LineChart values={series[range] ?? []} className="h-40" />
      <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} className="px-4" />
    </View>
  );
}
