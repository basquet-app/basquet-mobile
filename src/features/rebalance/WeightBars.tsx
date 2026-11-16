import { View } from "react-native";
import Svg, { Rect } from "react-native-svg";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { pct } from "@/lib/drift";
import { formatUsd } from "@/lib/format";
import type { PreviewTrade } from "@/lib/rebalance-preview";
import type { WeightPair } from "@/types/rebalance";

// Each stock's share now against its target: the lime bar is now, the tick is the target. With trades, each row also says
// what a rebalance would sell or buy of it.
export function WeightBars({ rows, trades }: { rows: WeightPair[]; trades?: PreviewTrade[] }) {
  return (
    <View className="gap-3">
      {rows.map((r) => (
        <View key={r.ticker} className="flex-row items-center gap-3">
          <StockIcon ticker={r.ticker} size={32} />
          <View className="min-w-0 flex-1 gap-1.5">
            <View className="flex-row items-baseline justify-between gap-2">
              <View className="flex-row items-baseline gap-2">
                <Text className="text-small font-semibold">{r.ticker}</Text>
                <TradeTag trade={trades?.find((t) => t.ticker === r.ticker)} />
              </View>
              <Text className="text-small text-ink-2">
                {pct(r.actualBps)} now · {pct(r.targetBps)} target
              </Text>
            </View>
            <Svg width="100%" height={6} viewBox="0 0 100 6" preserveAspectRatio="none">
              <Rect width={100} height={6} rx={3} fill={COLORS.chartMuted} />
              <Rect width={Math.min(100, r.actualBps / 100)} height={6} rx={3} fill={COLORS.lime} />
              <Rect x={Math.min(99.2, r.targetBps / 100)} width={0.8} height={6} fill={COLORS.ink} />
            </Svg>
          </View>
        </View>
      ))}
    </View>
  );
}

function TradeTag({ trade }: { trade?: PreviewTrade }) {
  if (!trade) return null;
  return <Text className={cn("text-caption font-semibold", trade.side === "sell" ? "text-down" : "text-up")}>{`${trade.side === "sell" ? "Sell" : "Buy"} ${formatUsd(trade.amount)}`}</Text>;
}
