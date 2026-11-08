import { useState, type ReactNode } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Delta } from "@/components/ui/Delta";
import { Money } from "@/components/ui/Money";
import { Text } from "@/components/ui/Text";
import { changePct } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";
import { LineChart } from "./LineChart";

type PerformanceChartProps = {
  series: Record<string, number[]>;
  defaultRange: string;
  /** "Total balance" style label over a big figure; leave out for a basket's price. */
  label?: string;
  /** Sits at the end of the range row, e.g. Deposit on Home. */
  action?: ReactNode;
};

// Value, change and chart; while you scrub, the header follows your finger.
export function PerformanceChart({ series, defaultRange, label, action }: PerformanceChartProps) {
  const [range, setRange] = useState(defaultRange);
  const [index, setIndex] = useState<number | null>(null);
  const values = series[range] ?? [];
  const at = index ?? values.length - 1;
  const period = index == null ? (range === "ALL" ? "All time" : `Past ${range}`) : rangeLabels(range, values.length)[at];

  return (
    <View className="gap-4">
      <View className="gap-1.5 px-4">
        {label ? <Text className="text-control font-medium text-ink-2">{label}</Text> : null}
        <Money value={values[at] ?? 0} size={label ? "display-xl" : "display"} />
        <Delta value={changePct(values.slice(0, at + 1))} size={label ? "lg" : "md"} period={period} />
      </View>
      <LineChart values={values} onScrub={setIndex} className={label ? "h-52" : "h-60"} />
      <View className="flex-row items-center justify-between px-4">
        <SegmentedControl options={Object.keys(series)} value={range} onChange={setRange} />
        {action}
      </View>
    </View>
  );
}
