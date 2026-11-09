import type { ReactNode } from "react";
import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { STOCK_HEX } from "@/constants/theme";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

const R = 42;
const C = 2 * Math.PI * R;
const GAP = 2.5;

// Ring of weighted arcs with a small gap between each; children sit in the hole. Same geometry as the web.
export function AllocationDonut({ items, children }: { items: AllocationItem[]; children?: ReactNode }) {
  const total = items.reduce((sum, it) => sum + it.weight, 0) || 1;
  const lengths = items.map((it) => (it.weight / total) * C);
  return (
    <View className="size-44 items-center justify-center">
      <View className="absolute inset-0 -rotate-90">
      <Svg viewBox="0 0 100 100" width="100%" height="100%">
        {items.map((it, i) => (
          <Circle
            key={it.label}
            cx={50}
            cy={50}
            r={R}
            fill="none"
            strokeWidth={11}
            stroke={STOCK_HEX[colorAt(i, it.color)]}
            strokeDasharray={`${Math.max(0, lengths[i] - GAP)} ${C}`}
            strokeDashoffset={-lengths.slice(0, i).reduce((s, l) => s + l, 0)}
          />
        ))}
      </Svg>
      </View>
      {children}
    </View>
  );
}
