import { useState, type ReactNode } from "react";
import { View } from "react-native";
import { Delta } from "@/components/ui/Delta";
import { Money } from "@/components/ui/Money";
import { Text } from "@/components/ui/Text";
import { changePct } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";
import { LineChart } from "./LineChart";
import { RangeTabs } from "./RangeTabs";

type PerformanceChartProps = {
  label: string;
  series: Record<string, number[]>;
  defaultRange: string;
  /** Sits at the end of the range row, e.g. Deposit on Home. */
  action?: ReactNode;
};

// Value, change and chart; while you scrub, the header follows your finger.
export function PerformanceChart({ label, series, defaultRange, action }: PerformanceChartProps) {
  const [range, setRange] = useState(defaultRange);
  const [index, setIndex] = useState<number | null>(null);
  const values = series[range] ?? [];
  const at = index ?? values.length - 1;
  const period = index == null ? (range === "ALL" ? "All time" : `Past ${range}`) : rangeLabels(range, values.length)[at];

  return (
    <View className="gap-5">
      <View className="gap-1.5 px-5">
        <Text className="text-control font-medium text-ink-2">{label}</Text>
        <Money value={values[at] ?? 0} size="display-xl" />
        <Delta value={changePct(values.slice(0, at + 1))} period={period} />
      </View>
      <LineChart values={values} onScrub={setIndex} className="h-52" />
      <View className="flex-row items-center justify-between px-5">
        <RangeTabs ranges={Object.keys(series)} value={range} onChange={setRange} />
        {action}
      </View>
    </View>
  );
}
