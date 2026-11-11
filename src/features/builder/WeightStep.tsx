import { Pressable, View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { StockIcon } from "@/components/market/StockIcon";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { stockName, useStocks } from "@/services/catalog";
import type { AllocationItem } from "@/types/stock";
import { weightPct } from "./draft";

const STEP = 5;

// Figma stock cards in the builder, with the web's − 30% + pill so each weight can be nudged.
export function WeightStep({ items, onNudge }: { items: AllocationItem[]; onNudge: (ticker: string, delta: number) => void }) {
  const stocks = useStocks();
  const nudge = (ticker: string, delta: number) => {
    tap();
    onNudge(ticker, delta);
  };
  return (
    <View className="gap-2">
      {items.map((it) => (
        <Glass key={it.label} radius="md" className="flex-row items-center gap-3 px-4 py-3">
          <StockIcon ticker={it.label} color={it.color} size={40} />
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="text-lead font-semibold">
              {stockName(stocks, it.label)}
            </Text>
            <Text className="text-small font-semibold tracking-ticker text-ink-3">{it.label}</Text>
          </View>
          <View className="flex-row items-center rounded-full border border-glass-line bg-glass-2 p-1">
            <Pressable accessibilityLabel={`Less ${it.label}`} disabled={it.weight <= STEP} onPress={() => nudge(it.label, -STEP)} className={cn("size-7 items-center justify-center rounded-full active:bg-glass-3", it.weight <= STEP && "opacity-40")}>
              <Icon name="minus" size={14} strokeWidth={2} className="text-ink-2" />
            </Pressable>
            <Text className="w-11 text-center text-control font-semibold">{weightPct(items, it)}%</Text>
            <Pressable accessibilityLabel={`More ${it.label}`} onPress={() => nudge(it.label, STEP)} className="size-7 items-center justify-center rounded-full active:bg-glass-3">
              <Icon name="plus" size={14} strokeWidth={2} className="text-ink-2" />
            </Pressable>
          </View>
        </Glass>
      ))}
    </View>
  );
}
