import { View } from "react-native";
import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import type { Stock } from "@/types/stock";

// One holding inside a basket: logo, name, ticker and weight, price and today's move.
export function BasketStockRow({ stock, weight }: { stock: Stock; weight: number }) {
  return (
    <View className="flex-row items-center gap-4 py-3.5">
      <View className="min-w-0 flex-1 flex-row items-center gap-3">
        <StockIcon ticker={stock.ticker} color={stock.color} size={40} />
        <View className="min-w-0 flex-1">
          <Text numberOfLines={1} className="font-semibold">
            {stock.name}
          </Text>
          <Text className="text-small text-ink-2">
            <Text className="text-small font-semibold tracking-ticker text-ink-2">{stock.ticker}</Text> · {weight}%
          </Text>
        </View>
      </View>
      <View className="items-end">
        <Text className="font-semibold">{formatUsd(stock.price)}</Text>
        <Delta value={stock.change} size="sm" />
      </View>
    </View>
  );
}
