import { useState } from "react";
import { Pressable, View } from "react-native";
import { SearchField } from "@/components/forms/SearchField";
import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";
import { tap } from "@/lib/haptics";
import type { Stock } from "@/types/stock";

type PickStepProps = { pool: Stock[]; picked: string[]; full: boolean; onToggle: (stock: Stock) => void };

// Every stock you can buy, with search on top: logo, name, price and today's move, and a tick. Picks keep their place so rows don't jump.
export function PickStep({ pool, picked, full, onToggle }: PickStepProps) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = q ? pool.filter((s) => s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)) : pool;
  return (
    <View className="gap-3">
      <SearchField value={query} onChange={setQuery} placeholder={`Search ${pool.length} stocks`} />
      <View className="-mx-2 gap-1.5">
        {shown.map((s) => {
          const on = picked.includes(s.ticker);
          return (
            <Pressable
              key={s.ticker}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              accessibilityLabel={`${s.name}, ${formatUsd(s.price)}`}
              disabled={full && !on}
              onPress={() => {
                tap();
                onToggle(s);
              }}
              className={cn("flex-row items-center gap-3 rounded-md px-2 py-2.5 active:bg-glass", on && "bg-glass", full && !on && "opacity-40")}
            >
              <StockIcon ticker={s.ticker} color={s.color} size={40} />
              <View className="min-w-0 flex-1">
                <Text numberOfLines={1} className="text-control font-semibold">
                  {s.name}
                </Text>
                <Text className="text-small font-semibold tracking-ticker text-ink-3">{s.ticker}</Text>
              </View>
              <View className="items-end">
                <Text className="text-control font-semibold tabular-nums">{formatUsd(s.price)}</Text>
                <Delta value={s.change} size="sm" />
              </View>
              <View className={cn("ml-1 size-6 items-center justify-center rounded-full", on ? "bg-lime" : "border border-ink-3")}>
                {on ? <Icon name="check" size={14} strokeWidth={2.75} className="text-on-lime" /> : null}
              </View>
            </Pressable>
          );
        })}
        {shown.length ? null : <Text className="py-12 text-center text-small text-ink-3">No stocks match “{query}”</Text>}
      </View>
    </View>
  );
}
