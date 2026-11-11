import { useState } from "react";
import { View } from "react-native";
import { StyledImage } from "@/components/ui/StyledImage";
import { Text } from "@/components/ui/Text";
import { STOCK_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import { stockColor } from "@/lib/stock-color";
import { logoFor } from "@/services/media";
import type { StockColor } from "@/types/stock";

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
  const [broken, setBroken] = useState(false);
  const logo = broken ? undefined : logoFor(ticker);
  return (
    <View
      className={cn("items-center justify-center overflow-hidden rounded-full", logo ? "bg-paper" : STOCK_FILL[stockColor(ticker, color)], SIZES[size], className)}
    >
      {logo ? <StyledImage source={logo} className="size-full" contentFit="cover" onError={() => setBroken(true)} /> : <Text className="font-bold text-on-stock">{ticker.charAt(0)}</Text>}
    </View>
  );
}
