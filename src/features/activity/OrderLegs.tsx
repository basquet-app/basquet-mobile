import { View } from "react-native";
import { GlassList } from "@/components/layout/GlassList";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import type { OrderDto } from "@/api/types";
import { toMoney } from "@/api/mappers";
import { formatUsd } from "@/lib/format";
import { useStocks } from "@/services/catalog";

type Leg = NonNullable<OrderDto["legs"]>[number];

const shares = (value: string) => Number(value).toFixed(4).replace(/\.?0+$/, "");

// Each stock the order traded: how many shares, at what average price, and the dollars.
export function OrderLegs({ title, legs }: { title: string; legs: Leg[] }) {
  const stocks = useStocks();
  return (
    <View className="gap-2.5">
      <Text className="text-small font-medium text-ink-2">{title}</Text>
      <GlassList radius="lg">
        {legs.map((leg) => (
          <View key={`${leg.ticker}-${leg.side}`} className="flex-row items-center gap-3 px-4 py-3">
            <StockIcon ticker={leg.ticker} size={36} />
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-control font-semibold">
                {stocks[leg.ticker]?.name ?? leg.ticker}
              </Text>
              <Text numberOfLines={1} className="text-small tabular-nums text-ink-3">
                {leg.shares && leg.price ? `${shares(leg.shares)} shares · avg ${formatUsd(toMoney(leg.price))}` : `${leg.ticker} · Waiting to fill`}
              </Text>
            </View>
            <Text className="text-control font-semibold tabular-nums">{leg.amount ? formatUsd(toMoney(leg.amount)) : "—"}</Text>
          </View>
        ))}
      </GlassList>
    </View>
  );
}
