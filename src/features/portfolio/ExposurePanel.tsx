import { View } from "react-native";
import { AllocationBar } from "@/components/charts/AllocationBar";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { colorAt } from "@/lib/stock-color";
import { stockName } from "@/services/catalog";
import type { AllocationItem, StockColor } from "@/types/stock";

const DOT: Record<StockColor, string> = {
  1: "bg-stock-1",
  2: "bg-stock-2",
  3: "bg-stock-3",
  4: "bg-stock-4",
  5: "bg-stock-5",
  6: "bg-stock-6",
  other: "bg-stock-other",
};

// By stock: one segmented bar of your whole portfolio, then a tile per stock with its share big and its colour as a dot.
export function ExposurePanel({ items, stockCount }: { items: AllocationItem[]; stockCount: number }) {
  const rest = stockCount - items.filter((it) => it.label !== "Other").length;
  return (
    <View className="mx-4 gap-4 rounded-lg border border-glass-line bg-glass p-5">
      <View className="flex-row items-baseline justify-between">
        <Text className="text-section font-semibold">By stock</Text>
        <Text className="text-small text-ink-2">{stockCount} stocks</Text>
      </View>
      <AllocationBar items={items} legend={false} />
      <View className="-m-1 flex-row flex-wrap">
        {items.map((it, i) => {
          const other = it.label === "Other";
          return (
            <View key={it.label} className="w-1/2 p-1">
              <View className="gap-3 rounded-md bg-glass-2 p-3.5">
                <View className="flex-row items-center justify-between">
                  {other ? (
                    <View className="size-8 items-center justify-center rounded-full bg-glass-3">
                      <Text className="text-caption font-semibold text-ink-2">+{rest}</Text>
                    </View>
                  ) : (
                    <StockIcon ticker={it.label} color={colorAt(i, it.color)} size={32} />
                  )}
                  <View className={cn("size-2.5 rounded-full", DOT[colorAt(i, it.color)])} />
                </View>
                <View>
                  <Text className="text-title font-semibold">{it.weight}%</Text>
                  <Text numberOfLines={1} className="text-small text-ink-2">
                    {other ? `${rest} more stocks` : stockName(it.label)}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
