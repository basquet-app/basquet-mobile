import { ScrollView } from "react-native";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketCard } from "@/components/market/BasketCard";
import { BasketRow } from "@/components/market/BasketRow";
import { HeaderActions } from "@/components/navigation/HeaderActions";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { QuickActions } from "@/features/home/QuickActions";
import { formatUsd } from "@/lib/format";
import { listTrendingBaskets } from "@/services/catalog";
import { getPortfolioSeries, getPositions } from "@/services/portfolio";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const positions = getPositions();
  const trending = listTrendingBaskets(5, positions.map((p) => p.basketId));
  return (
    <Screen>
      <HeaderActions />
      <PerformanceChart label="Total balance" series={getPortfolioSeries()} defaultRange="1Y" />
      <QuickActions />
      <Section title="Your baskets" action={{ label: "See all", onPress: () => router.push("/portfolio") }}>
        <View>
          {positions.map((p) => (
            <BasketRow
              key={p.basketId}
              basket={p.basket}
              detail={`${p.weight}% of your portfolio`}
              trailing={
                <View className="items-end gap-0.5">
                  <Text className="font-semibold">{formatUsd(p.value)}</Text>
                  <Delta value={p.returnPct} size="sm" />
                </View>
              }
            />
          ))}
        </View>
      </Section>
      <Section title="Trending" action={{ label: "Explore", onPress: () => router.push("/baskets") }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 px-5">
          {trending.map((b) => (
            <BasketCard key={b.id} basket={b} />
          ))}
        </ScrollView>
      </Section>
    </Screen>
  );
}
