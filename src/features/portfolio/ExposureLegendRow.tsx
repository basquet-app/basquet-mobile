import { Pressable, View } from "react-native";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { STOCK_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import type { StockColor } from "@/types/stock";
import { MoreBadge } from "./MoreBadge";

type ExposureLegendRowProps = {
  label: string;
  weight: number;
  color: StockColor;
  /** Set on the grouped tail row: how many stocks it stands for. */
  rest?: number;
  active: boolean;
  muted: boolean;
  onPress: () => void;
};

export function ExposureLegendRow({ label, weight, color, rest, active, muted, onPress }: ExposureLegendRowProps) {
  const name = rest == null ? label : `${rest} more`;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={`${name}, ${weight}%`}
      className={cn("flex-row items-center gap-2.5 rounded-sm px-2 py-1.5 active:bg-glass-2", active && "bg-glass-2", muted && "opacity-40")}
    >
      <View className={cn("size-2 rounded-full", STOCK_FILL[color])} />
      {rest == null ? <StockIcon ticker={label} color={color} size={24} /> : <MoreBadge count={rest} size="sm" />}
      <Text numberOfLines={1} className="min-w-0 flex-1 text-control font-semibold tracking-ticker">
        {name}
      </Text>
      <Text className="text-control font-medium tabular-nums">{weight}%</Text>
    </Pressable>
  );
}
