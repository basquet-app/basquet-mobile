import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { SearchField } from "@/components/forms/SearchField";
import { StockIcon } from "@/components/market/StockIcon";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Stock } from "@/types/stock";

type PickStepProps = { pool: Stock[]; picked: string[]; full: boolean; onToggle: (stock: Stock) => void };

// Search plus one checklist of stocks; picks keep their place so rows don't jump.
export function PickStep({ pool, picked, full, onToggle }: PickStepProps) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = q ? pool.filter((s) => s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)) : pool;
  return (
    <View className="flex-1 gap-2">
      <SearchField value={query} onChange={setQuery} placeholder="Search stocks" />
      <ScrollView keyboardShouldPersistTaps="handled" className="-mx-2" contentContainerClassName="pb-8">
        {shown.map((s) => {
          const on = picked.includes(s.ticker);
          return (
            <Pressable
              key={s.ticker}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              disabled={full && !on}
              onPress={() => {
                tap();
                onToggle(s);
              }}
              className={cn("flex-row items-center gap-3 rounded-md px-2 py-2 active:bg-glass", full && !on && "opacity-40")}
            >
              <StockIcon ticker={s.ticker} color={s.color} size={36} />
              <View className="min-w-0 flex-1">
                <Text numberOfLines={1} className="text-control font-semibold">
                  {s.name}
                </Text>
                <Text className="text-small font-semibold tracking-ticker text-ink-3">{s.ticker}</Text>
              </View>
              <View className={cn("size-5.5 items-center justify-center rounded-full", on ? "bg-lime" : "border border-ink-3")}>
                {on ? <Icon name="check" size={13} strokeWidth={2.75} className="text-on-lime" /> : null}
              </View>
            </Pressable>
          );
        })}
        {shown.length ? null : <Text className="py-12 text-center text-small text-ink-3">No stocks match “{query}”</Text>}
      </ScrollView>
    </View>
  );
}
