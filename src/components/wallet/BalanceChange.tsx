import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { direction, formatSignedUsd } from "@/lib/format";

const TONES = { up: "text-up", down: "text-down", flat: "text-ink-2" };

// Trend icon and percent in the direction colour, dollar change muted, then what period it covers.
export function BalanceChange({ value, amount, period }: { value: number; amount: number; period?: string }) {
  const dir = direction(value);
  return (
    <View className="flex-row items-center gap-2">
      <View className="flex-row items-center gap-1">
        <Icon name={dir === "down" ? "trend-down" : "trend-up"} size={16} className={TONES[dir]} />
        <Text className={cn("text-control font-semibold", TONES[dir])}>{Math.abs(value).toFixed(2)}%</Text>
      </View>
      <Text className="text-control font-medium text-ink-2">{formatSignedUsd(amount)}</Text>
      {period ? <Text className="text-control text-ink-3">{period}</Text> : null}
    </View>
  );
}
