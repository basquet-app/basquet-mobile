import { Pressable, TextInput, View } from "react-native";
import { useState } from "react";
import { Glass } from "@/components/layout/Glass";
import { StockIcon } from "@/components/market/StockIcon";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { stockName, useStocks } from "@/services/catalog";
import type { AllocationItem } from "@/types/stock";
import { weightPct } from "./draft";
import { useKeyboardBar } from "@/components/forms/useKeyboardBar";

type WeightStepProps = { items: AllocationItem[]; onSet: (ticker: string, pct: number) => void };

// Figma stock cards in the builder, with the web's − 30% + pill: the buttons move a weight by 1%, and tapping the number lets
// you type any weight. The other stocks share what's left, so the total stays 100%.
export function WeightStep({ items, onSet }: WeightStepProps) {
  const stocks = useStocks();
  const most = 100 - (items.length - 1);
  return (
    <View className="gap-2">
      {items.map((it) => {
        const pct = weightPct(items, it);
        const step = (delta: number) => (tap(), onSet(it.label, pct + delta));
        return (
          <Glass key={it.label} radius="md" className="flex-row items-center gap-3 px-4 py-3">
            <StockIcon ticker={it.label} color={it.color} size={40} />
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-lead font-semibold">
                {stockName(stocks, it.label)}
              </Text>
              <Text className="text-small font-semibold tracking-ticker text-ink-3">{it.label}</Text>
            </View>
            <View className="flex-row items-center rounded-full border border-glass-line bg-glass-2 p-1">
              <Pressable accessibilityLabel={`Less ${it.label}`} disabled={pct <= 1} onPress={() => step(-1)} className={cn("size-7 items-center justify-center rounded-full active:bg-glass-3", pct <= 1 && "opacity-40")}>
                <Icon name="minus" size={14} strokeWidth={2} className="text-ink-2" />
              </Pressable>
              <WeightInput label={it.label} value={pct} onSet={(v) => onSet(it.label, v)} />
              <Pressable accessibilityLabel={`More ${it.label}`} disabled={pct >= most} onPress={() => step(1)} className={cn("size-7 items-center justify-center rounded-full active:bg-glass-3", pct >= most && "opacity-40")}>
                <Icon name="plus" size={14} strokeWidth={2} className="text-ink-2" />
              </Pressable>
            </View>
          </Glass>
        );
      })}
    </View>
  );
}

// The percent as one label, centred like the − and + beside it; tapping it swaps in a number field until you finish typing.
// What you type is applied when you finish (or tap away); an empty field keeps the old value.
function WeightInput({ label, value, onSet }: { label: string; value: number; onSet: (pct: number) => void }) {
  const [typed, setTyped] = useState<string | null>(null);
  const done = () => {
    const n = parseInt(typed ?? "", 10);
    if (Number.isFinite(n)) onSet(n);
    setTyped(null);
  };
  const keyboard = useKeyboardBar(done);
  return (
    <View className="h-7 w-12 items-center justify-center">
      {keyboard.bar}
      {typed == null ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`${label} weight, ${value}%. Tap to type a weight.`} onPress={() => setTyped("")} hitSlop={6}>
          <Text className="text-control font-semibold tabular-nums">{`${value}%`}</Text>
        </Pressable>
      ) : (
        <TextInput
          accessibilityLabel={`${label} weight`}
          value={typed}
          placeholder={String(value)}
          onChangeText={(t) => setTyped(t.replace(/[^0-9]/g, "").slice(0, 3))}
          onBlur={done}
          onSubmitEditing={done}
          autoFocus
          keyboardType="number-pad"
          returnKeyType="done"
          inputAccessoryViewID={keyboard.inputAccessoryViewID}
          className="h-7 w-12 p-0 text-center font-sans text-control leading-none font-semibold text-ink"
        />
      )}
    </View>
  );
}
