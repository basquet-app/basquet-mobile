import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { useStocks } from "@/services/catalog";
import type { Basket } from "@/types/basket";

// What the amount turns into: each stock, its weight and its dollars, so the order reads as this basket and not just a number.
export function OrderSplit({ basket, amount, sell }: { basket: Basket; amount: number; sell?: boolean }) {
  const stocks = useStocks();
  return (
    <View className="gap-3">
      <Text className="text-small font-medium text-ink-2">
        {sell ? "You sell" : "Your"} {formatUsdShort(amount)} {sell ? "across" : "buys"}
      </Text>
      <Glass className="px-4">
        {basket.allocation.map((a, i) => (
          <View key={a.label} className={i ? "flex-row items-center gap-3 border-t border-glass-line py-3" : "flex-row items-center gap-3 py-3"}>
            <StockIcon ticker={a.label} color={a.color} size={36} />
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-control font-semibold">
                {stocks[a.label]?.name ?? a.label}
              </Text>
              <Text className="text-small text-ink-3">
                {a.label} · {Math.round(a.weight)}%
              </Text>
            </View>
            <Text className="text-control font-semibold tabular-nums">{formatUsd((amount * a.weight) / 100)}</Text>
          </View>
        ))}
      </Glass>
    </View>
  );
}
