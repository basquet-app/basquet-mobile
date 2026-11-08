import { View } from "react-native";
import { useRouter } from "expo-router";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketRow } from "@/components/market/BasketRow";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { listTrendingBaskets } from "@/services/catalog";
import { getPortfolioSeries, getPositions } from "@/services/portfolio";

// Same as phone Home on the web: balance and chart, your baskets, then what's trending.
export default function HomeScreen() {
  const router = useRouter();
  const positions = getPositions();
  const trending = listTrendingBaskets(5, positions.map((p) => p.basketId));
  return (
    <Screen header={<MainAppBar />}>
      <PerformanceChart
        label="Total balance"
        series={getPortfolioSeries()}
        defaultRange="1Y"
        action={<Button variant="secondary" size="sm" icon="arrow-down-left" onPress={() => router.push("/deposit")}>Deposit</Button>}
      />
      <Section title="Your baskets" action={{ label: "See all", onPress: () => router.push("/portfolio") }}>
        <View>
          {positions.map((p) => (
            <BasketRow
              key={p.basketId}
              basket={p.basket}
              detail={`${p.basket.allocation.length} stocks`}
              trailing={
                <View className="items-end">
                  <Text className="font-semibold">{formatUsd(p.value)}</Text>
                  <Delta value={p.returnPct} size="sm" />
                </View>
              }
            />
          ))}
        </View>
      </Section>
      <Section title="Trending baskets" action={{ label: "See all", onPress: () => router.push("/baskets") }}>
        <View>
          {trending.map((b) => (
            <BasketRow key={b.id} basket={b} size={24} detail={`${b.holders.toLocaleString("en-US")} holders`} />
          ))}
        </View>
      </Section>
    </Screen>
  );
}
