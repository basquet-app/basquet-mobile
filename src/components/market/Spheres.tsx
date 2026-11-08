import { View } from "react-native";
import type { AllocationItem } from "@/types/stock";
import { StockIcon, type StockIconSize } from "./StockIcon";

// Overlapping logos for the first few stocks in a basket.
export function Spheres({ items, size = 32 }: { items: AllocationItem[]; size?: StockIconSize }) {
  return (
    <View className="flex-row items-center">
      {items.map((it, i) => (
        <StockIcon key={it.label} ticker={it.label} color={it.color} size={size} className={i ? "-ml-2 border-2 border-canvas" : "border-2 border-canvas"} />
      ))}
    </View>
  );
}
