import { Pressable, ScrollView, View } from "react-native";
import { StockIcon } from "@/components/market/StockIcon";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { stockName } from "@/services/catalog";
import type { AllocationItem } from "@/types/stock";
import { weightPct } from "./draft";

const STEP = 5;

// Each stock with the web's compact − 30% + pill; percentages re-normalise as you nudge.
export function WeightStep({ items, onNudge }: { items: AllocationItem[]; onNudge: (ticker: string, delta: number) => void }) {
  const nudge = (ticker: string, delta: number) => {
    tap();
    onNudge(ticker, delta);
  };
  return (
    <ScrollView contentContainerClassName="pb-8">
      {items.map((it) => (
        <View key={it.label} className="flex-row items-center gap-3 py-2">
          <StockIcon ticker={it.label} color={it.color} size={36} />
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="text-control font-semibold">
              {stockName(it.label)}
            </Text>
            <Text className="text-small font-semibold tracking-ticker text-ink-3">{it.label}</Text>
          </View>
          <View className="flex-row items-center rounded-full border border-glass-line bg-glass-2 p-1">
            <Pressable accessibilityLabel={`Less ${it.label}`} disabled={it.weight <= STEP} onPress={() => nudge(it.label, -STEP)} className={cn("size-7 items-center justify-center rounded-full active:bg-glass-3", it.weight <= STEP && "opacity-40")}>
              <Icon name="minus" size={14} strokeWidth={2} className="text-ink-2" />
            </Pressable>
            <Text className="w-12 text-center text-control font-semibold">{weightPct(items, it)}%</Text>
            <Pressable accessibilityLabel={`More ${it.label}`} onPress={() => nudge(it.label, STEP)} className="size-7 items-center justify-center rounded-full active:bg-glass-3">
              <Icon name="plus" size={14} strokeWidth={2} className="text-ink-2" />
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
