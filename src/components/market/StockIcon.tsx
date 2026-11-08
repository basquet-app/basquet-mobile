import { View } from "react-native";
import { StyledImage } from "@/components/ui/StyledImage";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { stockColor } from "@/lib/stock-color";
import { logoFor } from "@/services/media";
import type { StockColor } from "@/types/stock";

const FILL: Record<StockColor, string> = {
  1: "bg-stock-1",
  2: "bg-stock-2",
  3: "bg-stock-3",
  4: "bg-stock-4",
  5: "bg-stock-5",
  6: "bg-stock-6",
  other: "bg-stock-other",
};

const SIZES = { 20: "size-5", 24: "size-6", 28: "size-7", 32: "size-8", 36: "size-9", 40: "size-10", 44: "size-11" };

export type StockIconSize = keyof typeof SIZES;

type StockIconProps = {
  ticker: string;
  color?: StockColor;
  size?: StockIconSize;
  className?: string;
};

// Company logo on white, or the ticker's first letter on its stock colour.
export function StockIcon({ ticker, color, size = 40, className }: StockIconProps) {
  const logo = logoFor(ticker);
  return (
    <View
      className={cn("items-center justify-center overflow-hidden rounded-full", logo ? "bg-paper" : FILL[stockColor(ticker, color)], SIZES[size], className)}
    >
      {logo ? <StyledImage source={logo} className="size-full" contentFit="cover" /> : <Text className="font-bold text-on-stock">{ticker.charAt(0)}</Text>}
    </View>
  );
}
