import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Button } from "@/components/ui/Button";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { BalanceChart } from "@/features/home/BalanceChart";
import { PositionCard } from "@/features/home/PositionCard";
import { listTrendingBaskets } from "@/services/catalog";
import { getPortfolio, getPortfolioSeries, getPositions } from "@/services/portfolio";

// Home: balance and chart, Deposit (the one action no tab already has), your baskets, trending.
export default function HomeScreen() {
  const router = useRouter();
  const portfolio = getPortfolio();
  const positions = getPositions();
  const trending = listTrendingBaskets(3, positions.map((p) => p.basketId));
  return (
    <Screen header={<MainAppBar />} backdrop>
      <PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />
      <BalanceChart series={getPortfolioSeries()} />
      <View className="px-4">
        <Button variant="tertiary" icon="arrow-down-left" onPress={() => router.push("/deposit")}>
          Deposit
        </Button>
      </View>
      <Section title="Your baskets" action={{ label: "See all", onPress: () => router.push("/portfolio") }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 px-4">
          {positions.map((p) => (
            <PositionCard key={p.basketId} basket={p.basket} value={p.value} returnPct={p.returnPct} />
          ))}
        </ScrollView>
      </Section>
      <TrendingBaskets baskets={trending} />
    </Screen>
  );
}
