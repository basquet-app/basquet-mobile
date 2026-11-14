import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";
import { makerHandle } from "@/lib/curated";
import type { StockIconSize } from "./StockIcon";

type BasketRowProps = {
  basket: Basket;
  /** Second line; defaults to the stock count and curator. */
  detail?: ReactNode;
  /** Right column; defaults to the return. */
  trailing?: ReactNode;
  spark?: boolean;
  size?: StockIconSize;
  onPress?: () => void;
  className?: string;
};

// One basket as a tappable row: logos, name, trend and return. Opens the basket unless told otherwise.
export function BasketRow({ basket, detail, trailing, spark, size = 28, onPress, className }: BasketRowProps) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        tap();
        if (onPress) onPress();
        else router.push(`/basket/${basket.id}`);
      }}
      className={cn("flex-row items-center gap-3 px-4 py-3 active:bg-glass", className)}
    >
      <Spheres items={basket.allocation.slice(0, 3)} size={size} />
      <View className="min-w-0 flex-1 gap-0.5">
        <Text numberOfLines={1} className="font-semibold">
          {basket.name}
        </Text>
        {detail && typeof detail !== "string" ? (
          detail
        ) : (
          <Text numberOfLines={1} className="text-small text-ink-2">
            {detail ?? `${basket.allocation.length} stocks${makerHandle(basket) ? ` · ${makerHandle(basket)}` : ""}`}
          </Text>
        )}
      </View>
      {spark ? <Sparkline values={basket.spark} className="h-8 w-14" /> : null}
      <View className="min-w-18 items-end">{trailing ?? <Delta value={basket.returnPct} size="sm" />}</View>
    </Pressable>
  );
}
