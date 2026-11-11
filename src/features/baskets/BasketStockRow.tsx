import { View } from "react-native";
import { StockIcon } from "@/components/market/StockIcon";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import type { Stock } from "@/types/stock";

type BasketStockRowProps = { stock: Stock; weight: number; onSell?: () => void };

// The web BasketStockRow (phone): logo, name over ticker and weight, price over today's move, and a small Sell when you own the basket.
export function BasketStockRow({ stock, weight, onSell }: BasketStockRowProps) {
  return (
    <View className="flex-row items-center gap-3 py-3.5">
      <StockIcon ticker={stock.ticker} color={stock.color} size={40} />
      <View className="min-w-0 flex-1">
        <Text numberOfLines={1} className="font-semibold">
          {stock.name}
        </Text>
        <Text className="text-small text-ink-2">
          <Text className="text-small font-semibold text-ink-2">{stock.ticker}</Text> · {weight}%
        </Text>
      </View>
      <View className="items-end">
        <Text className="font-semibold">{formatUsd(stock.price)}</Text>
        <Delta value={stock.change} size="sm" />
      </View>
      {onSell ? (
        <Button variant="tertiary" size="sm" label={`Sell ${stock.ticker}`} onPress={onSell} className="h-7 px-3">
          Sell
        </Button>
      ) : null}
    </View>
  );
}
