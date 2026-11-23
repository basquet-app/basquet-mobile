import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";
import type { PortfolioPosition } from "@/types/portfolio";

// On a basket you own: what your part is worth now, and how much you're up or down on it since you bought. No + or − signs:
// the "Your gain" or "Your loss" label (yours since you bought, not the chart's period) and the colour already say which.
export function HoldingSummary({ position }: { position: PortfolioPosition }) {
  const gain = position.value - position.cost;
  const tone = gain > 0.004 ? "text-up" : gain < -0.004 ? "text-down" : "text-ink-2";
  return (
    <Glass radius="md" className="mx-4 flex-row items-center justify-between px-4 py-3">
      <View className="gap-0.5">
        <Text className="text-small text-ink-2">Your holding</Text>
        <Text className="text-lead font-semibold tabular-nums">{formatUsd(position.value)}</Text>
      </View>
      <View className="items-end gap-0.5">
        <Text className="text-small text-ink-2">{gain < -0.004 ? "Your loss" : "Your gain"}</Text>
        <Text className={cn("text-lead font-semibold tabular-nums", tone)}>{`${formatUsd(Math.abs(gain))} (${Math.abs(position.returnPct).toFixed(2)}%)`}</Text>
      </View>
    </Glass>
  );
}
