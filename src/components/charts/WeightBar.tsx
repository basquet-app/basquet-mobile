import Svg, { Rect } from "react-native-svg";
import { STOCK_HEX } from "@/constants/theme";
import type { StockColor } from "@/types/stock";

type WeightBarProps = { value: number; max?: number; color: StockColor };

// A thin rounded bar showing a share; drawn in SVG so the fill width can follow the number.
export function WeightBar({ value, max = 100, color }: WeightBarProps) {
  const pct = `${Math.min(100, (value / (max || 1)) * 100)}%`;
  return (
    <Svg width="100%" height={4}>
      <Rect width="100%" height={4} rx={2} fill="rgba(255, 255, 255, 0.08)" />
      <Rect width={pct} height={4} rx={2} fill={STOCK_HEX[color]} />
    </Svg>
  );
}
