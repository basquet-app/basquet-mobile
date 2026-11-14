import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { useStocks } from "@/services/catalog";

// Selling one stock out of a basket: which stock, its price per share, and roughly how many shares the amount is.
export function StockSellRow({ ticker, basketName, amount }: { ticker: string; basketName: string; amount: number }) {
  const stock = useStocks()[ticker];
  const shares = stock?.price ? amount / stock.price : null;
  return (
    <View className="gap-3">
      <Text className="text-small font-medium text-ink-2">You sell</Text>
      <Glass className="flex-row items-center gap-3 px-4 py-3">
        <StockIcon ticker={ticker} color={stock?.color} size={40} />
        <View className="min-w-0 flex-1">
          <Text numberOfLines={1} className="text-control font-semibold">
            {stock?.name ?? ticker}
          </Text>
          <Text numberOfLines={1} className="text-small text-ink-3">
            {ticker} · from {basketName}
          </Text>
        </View>
        <View className="items-end">
          <Text className="text-control font-semibold tabular-nums">{formatUsd(amount)}</Text>
          {stock?.price ? (
            <Text className="text-small text-ink-3 tabular-nums">
              {shares && shares < 1 ? `${shares.toFixed(4)} sh` : `${(shares ?? 0).toFixed(2)} sh`} · {formatUsd(stock.price)}
            </Text>
          ) : null}
        </View>
      </Glass>
      <Text className="text-small text-ink-3">The rest of {basketName} stays, so it ends up off its target mix. You can rebalance it any time from the basket. No network fees.</Text>
    </View>
  );
}
