import { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Rect } from "react-native-svg";
import { Text } from "@/components/ui/Text";
import { STOCK_HEX } from "@/constants/theme";
import { STOCK_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

const GAP = 4;
// One segmented bar of weights plus a two-column legend with percentages.
export function AllocationBar({ items, legend = true }: { items: AllocationItem[]; legend?: boolean }) {
  const [width, setWidth] = useState(0);
  const total = items.reduce((s, it) => s + it.weight, 0) || 1;
  const usable = width - GAP * (items.length - 1);
  const widths = items.map((it) => Math.max(6, (it.weight / total) * usable));
  const starts = widths.map((_, i) => widths.slice(0, i).reduce((s, w) => s + w + GAP, 0));
  return (
    <View className="gap-4">
      <View className="h-2.5" onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}>
        {width ? (
          <Svg width={width} height={10}>
            {items.map((it, i) => (
              <Rect key={it.label} x={starts[i]} y={0} width={widths[i]} height={10} rx={5} fill={STOCK_HEX[colorAt(i, it.color)]} />
            ))}
          </Svg>
        ) : null}
      </View>
      {legend ? (
        <View className="flex-row flex-wrap gap-y-2">
          {items.map((it, i) => (
            <View key={it.label} className="w-1/2 flex-row items-center gap-2 pr-4">
              <View className={cn("size-2.5 rounded-full", STOCK_FILL[colorAt(i, it.color)])} />
              <Text numberOfLines={1} className="min-w-0 flex-1 text-caption font-semibold tracking-ticker">
                {it.label}
              </Text>
              <Text className="text-small text-ink-2">{it.weight}%</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
