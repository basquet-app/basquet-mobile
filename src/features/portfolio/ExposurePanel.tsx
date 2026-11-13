import { EmptyState } from "@/components/ui/EmptyState";
import { useState } from "react";
import { View } from "react-native";
import { AllocationDonut } from "@/components/charts/AllocationDonut";
import { Glass } from "@/components/layout/Glass";
import { Section } from "@/components/layout/Section";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";
import { ExposureLegendRow } from "./ExposureLegendRow";
import { MoreBadge } from "./MoreBadge";

const OTHER = "Other";

export function ExposurePanel({ items, stockCount }: { items: AllocationItem[]; stockCount: number }) {
  const [selected, setSelected] = useState<string | null>(null);
  const rest = stockCount - items.filter((it) => it.label !== OTHER).length;
  const focusIndex = items.findIndex((it) => it.label === selected);
  const focus = items[focusIndex];

  const select = (label: string | null) => {
    tap();
    setSelected(label);
  };

  if (!items.length)
    return (
      <Section title="By stock">
        <EmptyState size="card" icon="pie" title="No stocks yet" line="Once you own a basket, the stocks inside it show up here by weight." />
      </Section>
    );
  return (
    <Section title="By stock">
      <Glass className="mx-4 flex-row items-center gap-3 py-3 pl-4 pr-2">
        <AllocationDonut items={items} selected={selected} onSelect={select}>
          {focus ? (
            <View className="items-center gap-1">
              {focus.label === OTHER ? (
                <MoreBadge count={rest} size="md" />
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
          {items.map((it, i) => (
            <ExposureLegendRow
              key={it.label}
              label={it.label}
              weight={it.weight}
              color={colorAt(i, it.color)}
              rest={it.label === OTHER ? rest : undefined}
              active={selected === it.label}
              muted={selected != null && selected !== it.label}
              onPress={() => select(selected === it.label ? null : it.label)}
            />
          ))}
        </View>
      </Glass>
    </Section>
  );
}
