import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { tap } from "@/lib/haptics";
import type { Stock } from "@/types/stock";

type BasketStockRowProps = { stock: Stock; weight: number };

// The web BasketStockRow (phone): logo, name over ticker and weight, price over today's move. Tap for the stock.
export function BasketStockRow({ stock, weight }: BasketStockRowProps) {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${stock.name}, ${formatUsd(stock.price)}`}
      onPress={() => (tap(), router.push({ pathname: "/stock/[ticker]", params: { ticker: stock.ticker } }))}
      className="flex-row items-center gap-3 py-3.5 active:opacity-70"
    >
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
    </Pressable>
  );
}
