import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { direction, formatSignedUsd } from "@/lib/format";

// Change as a glass pill: coloured arrow, then "+$4,511.65 (+18.73%)", with the period beside it.
export function DeltaPill({ pct, amount, period }: { pct: number; amount: number; period: string }) {
  const dir = direction(pct);
  return (
    <View className="flex-row items-center gap-2">
      <View className="flex-row items-center gap-1.5 rounded-full border border-glass-line bg-glass-2 px-2.5 py-1">
        <Text className={cn("text-control font-semibold", dir === "down" ? "text-down" : "text-up")}>{dir === "down" ? "↓" : "↑"}</Text>
        <Text className="text-control font-semibold">
          {formatSignedUsd(amount)} ({pct >= 0 ? "+" : "−"}
          {Math.abs(pct).toFixed(2)}%)
        </Text>
      </View>
      <Text className="text-small text-ink-2">{period}</Text>
    </View>
  );
}
