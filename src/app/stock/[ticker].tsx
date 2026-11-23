import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketRow } from "@/components/market/BasketRow";
import { StockIcon } from "@/components/market/StockIcon";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { BasketChart } from "@/features/baskets/BasketChart";
import { formatUsd } from "@/lib/format";
import { useBaskets, useStocks } from "@/services/catalog";
import { useStockTrades } from "@/services/portfolio";
import { basketsWith, useStockSeries, useStockSeriesDays } from "@/services/stock";

// One stock: its price and today's move, its price over time, and the baskets that hold it (stocks are bought through a basket).
export default function StockScreen() {
  const { ticker = "" } = useLocalSearchParams<{ ticker: string }>();
  const stock = useStocks()[ticker.toUpperCase()];
  const series = useStockSeries(ticker.toUpperCase());
  const days = useStockSeriesDays(ticker.toUpperCase());
  const trades = useStockTrades(ticker.toUpperCase());
  const holding = basketsWith(useBaskets(), ticker.toUpperCase());
  if (!stock) return null;
  return (
    <Screen backdrop header={<AppBar left={<BackButton />} />} className="gap-6">
      <View className="gap-3 px-4">
        <View className="flex-row items-center gap-3">
          <StockIcon ticker={stock.ticker} color={stock.color} size={44} />
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="text-section font-semibold">
              {stock.name}
            </Text>
            <Text className="text-small font-semibold tracking-ticker text-ink-3">{stock.ticker}</Text>
          </View>
        </View>
        <View className="flex-row items-baseline gap-3">
          <Text className="text-page font-semibold tabular-nums">{formatUsd(stock.price)}</Text>
          <Delta value={stock.change} period="Today" />
        </View>
      </View>
      <BasketChart series={series} days={days} trades={trades} last={stock.price} />
      <Section title={holding.length ? `In ${holding.length} ${holding.length === 1 ? "basket" : "baskets"}` : "Not in a basket yet"}>
        {holding.length ? (
          holding.map(({ basket, weight }) => <BasketRow key={basket.id} basket={basket} detail={`${weight}% ${stock.ticker}`} />)
        ) : (
          <Text className="px-4 text-small text-ink-2">{`Build a basket with ${stock.ticker} to buy it.`}</Text>
        )}
      </Section>
    </Screen>
  );
}
