import { View } from "react-native";
import { AllocationDonut } from "@/components/charts/AllocationDonut";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem, StockColor } from "@/types/stock";

const FILL: Record<StockColor, string> = {
  1: "bg-stock-1",
  2: "bg-stock-2",
  3: "bg-stock-3",
  4: "bg-stock-4",
  5: "bg-stock-5",
  6: "bg-stock-6",
  other: "bg-stock-other",
};

// The web "By stock" panel: donut with the stock count, and each ticker's share.
export function ExposurePanel({ items, stockCount }: { items: AllocationItem[]; stockCount: number }) {
  return (
    <View className="mx-4 rounded-lg border border-glass-line bg-glass p-5">
      <Text className="mb-4 text-section font-semibold">By stock</Text>
      <View className="flex-row items-center gap-6">
        <AllocationDonut items={items}>
          <Text className="text-section font-semibold">{stockCount}</Text>
          <Text className="text-caption text-ink-2">stocks</Text>
        </AllocationDonut>
        <View className="min-w-0 flex-1 gap-2.5">
          {items.map((it, i) => (
            <View key={it.label} className="flex-row items-center gap-2.5">
              <View className={cn("h-4 w-1 rounded-full", FILL[colorAt(i, it.color)])} />
              <StockIcon ticker={it.label} color={colorAt(i, it.color)} size={20} />
              <Text numberOfLines={1} className="min-w-0 flex-1 text-small font-semibold tracking-ticker">
                {it.label}
              </Text>
              <Text className="text-small text-ink-2">{it.weight}%</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
