import { View } from "react-native";
import { AllocationDonut } from "@/components/charts/AllocationDonut";
import { WeightBar } from "@/components/charts/WeightBar";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { colorAt } from "@/lib/stock-color";
import { stockName } from "@/services/catalog";
import type { AllocationItem } from "@/types/stock";

// By stock: a big donut with your top holding in the middle, then each stock with a bar in its colour sized to its share.
export function ExposurePanel({ items, stockCount }: { items: AllocationItem[]; stockCount: number }) {
  const named = items.filter((it) => it.label !== "Other");
  const top = named[0];
  const max = Math.max(...items.map((it) => it.weight));
  const rest = stockCount - named.length;
  return (
    <View className="mx-4 gap-5 rounded-lg border border-glass-line bg-glass p-5">
      <View className="flex-row items-baseline justify-between">
        <Text className="text-section font-semibold">By stock</Text>
        <Text className="text-small text-ink-2">{stockCount} stocks</Text>
      </View>
      <View className="items-center">
        <AllocationDonut items={items}>
          {top ? (
            <>
              <Text className="text-section font-semibold">{top.weight}%</Text>
              <Text className="text-caption text-ink-2">{top.label}</Text>
            </>
          ) : null}
        </AllocationDonut>
      </View>
      <View className="gap-4">
        {items.map((it, i) => {
          const other = it.label === "Other";
          return (
            <View key={it.label} className="flex-row items-center gap-3">
              {other ? (
                <View className="size-8 items-center justify-center rounded-full bg-glass-2">
                  <Text className="text-caption font-semibold text-ink-2">+{rest}</Text>
                </View>
              ) : (
                <StockIcon ticker={it.label} color={colorAt(i, it.color)} size={32} />
              )}
              <View className="min-w-0 flex-1 gap-1.5">
                <View className="flex-row items-baseline gap-2">
                  <Text className="text-control font-semibold tracking-ticker">{other ? "Other" : it.label}</Text>
                  <Text numberOfLines={1} className="min-w-0 flex-1 text-small text-ink-3">
                    {other ? `${rest} more stocks` : stockName(it.label)}
                  </Text>
                  <Text className="text-control font-semibold">{it.weight}%</Text>
                </View>
                <WeightBar value={it.weight} max={max} color={colorAt(i, it.color)} />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
