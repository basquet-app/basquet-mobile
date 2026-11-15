import { View } from "react-native";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";
import type { PreviewTrade } from "@/lib/rebalance-preview";

// What the swipe will do, before it does it: each sell and buy with a rough amount.
export function TradePreview({ trades }: { trades: PreviewTrade[] }) {
  return (
    <View className="gap-1 rounded-lg border border-glass-line bg-glass px-4 py-2">
      <Text className="pt-2 pb-1 text-caption font-semibold tracking-label text-ink-3 uppercase">What will trade</Text>
      {trades.length ? (
        trades.map((t) => (
          <View key={`${t.side}-${t.ticker}`} className="flex-row items-center gap-3 py-2">
            <StockIcon ticker={t.ticker} size={32} />
            <Text className="flex-1 text-control font-semibold">
              <Text className={cn("text-control font-semibold", t.side === "sell" ? "text-down" : "text-up")}>{t.side === "sell" ? "Sell" : "Buy"}</Text> {t.ticker}
            </Text>
            <Text className="text-control tabular-nums text-ink-2">about {formatUsd(t.amount)}</Text>
          </View>
        ))
      ) : (
        <Text className="py-2 text-small text-ink-2">Everything is within $1 of target, so nothing needs to trade.</Text>
      )}
      <Text className="pb-2 text-caption text-ink-3">Amounts are estimates. Prices can move a little while it runs.</Text>
    </View>
  );
}
