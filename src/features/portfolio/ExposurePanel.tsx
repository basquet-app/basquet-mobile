import { useState } from "react";
import { Pressable, View } from "react-native";
import { AllocationDonut } from "@/components/charts/AllocationDonut";
import { Glass } from "@/components/layout/Glass";
import { Section } from "@/components/layout/Section";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { colorAt } from "@/lib/stock-color";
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

// By stock: section heading, then a compact glass card — donut beside a synced legend.
export function ExposurePanel({ items, stockCount }: { items: AllocationItem[]; stockCount: number }) {
  const [selected, setSelected] = useState<string | null>(null);
  const rest = stockCount - items.filter((it) => it.label !== "Other").length;
  const focus = items.find((it) => it.label === selected);
  const focusIndex = focus ? items.indexOf(focus) : -1;
  const other = focus?.label === "Other";

  const select = (label: string | null) => {
    tap();
    setSelected(label);
  };

  return (
    <Section title="By stock" meta={`${stockCount} stocks`}>
      <Glass className="mx-4 p-4">
        <View className="flex-row items-center gap-4">
          <AllocationDonut items={items} selected={selected} onSelect={select}>
            {focus ? (
              <View className="items-center gap-0.5">
                {other ? (
                  <View className="size-7 items-center justify-center rounded-full bg-glass-3">
                    <Text className="text-caption font-semibold text-ink-2">+{rest}</Text>
                  </View>
                ) : (
                  <StockIcon ticker={focus.label} color={colorAt(focusIndex, focus.color)} size={28} />
                )}
                <Text className="text-title font-semibold tabular-nums">{focus.weight}%</Text>
              </View>
            ) : (
              <View className="items-center">
                <Text className="text-heading font-semibold tabular-nums">{stockCount}</Text>
                <Text className="text-caption text-ink-2">stocks</Text>
              </View>
            )}
          </AllocationDonut>

          <View className="min-w-0 flex-1">
            {items.map((it, i) => {
              const isOther = it.label === "Other";
              const active = selected === it.label;
              const mute = selected != null && !active;
              return (
                <Pressable
                  key={it.label}
                  onPress={() => select(active ? null : it.label)}
                  className={cn("flex-row items-center gap-2 rounded-md py-1.5 pr-1 active:opacity-80", active && "bg-glass-2")}
                >
                  <View className={cn("h-3.5 w-1 rounded-full", DOT[colorAt(i, it.color)], mute && "opacity-35")} />
                  {isOther ? (
                    <View className={cn("size-5 items-center justify-center rounded-full bg-glass-3", mute && "opacity-45")}>
                      <Text className="text-micro font-semibold text-ink-2">+{rest}</Text>
                    </View>
                  ) : (
                    <View className={cn(mute && "opacity-45")}>
                      <StockIcon ticker={it.label} color={colorAt(i, it.color)} size={20} />
                    </View>
                  )}
                  <Text numberOfLines={1} className={cn("min-w-0 flex-1 text-small font-semibold tracking-ticker", mute ? "text-ink-3" : "text-ink")}>
                    {isOther ? `${rest} more` : it.label}
                  </Text>
                  <Text className={cn("text-small tabular-nums", mute ? "text-ink-3" : "text-ink-2")}>{it.weight}%</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Glass>
    </Section>
  );
}
