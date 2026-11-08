import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketCard } from "@/components/market/BasketCard";
import { BasketRow } from "@/components/market/BasketRow";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { useToast } from "@/components/toasts/toast-context";
import { ActionRow } from "@/components/wallet/ActionRow";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { BalanceChart } from "@/features/home/BalanceChart";
import { listTrendingBaskets } from "@/services/catalog";
import { getPortfolio, getPortfolioSeries, getPositions } from "@/services/portfolio";

// Figma Home: balance with its change pill, quick actions, your baskets as cards; plus the web's chart and trending list.
export default function HomeScreen() {
  const router = useRouter();
  const toast = useToast();
  const portfolio = getPortfolio();
  const positions = getPositions();
  const trending = listTrendingBaskets(3, positions.map((p) => p.basketId));
  return (
    <Screen header={<MainAppBar />} backdrop>
      <PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} period="This year" />
      <BalanceChart series={getPortfolioSeries()} />
      <ActionRow
        items={[
          { icon: "plus", label: "Buy", onPress: () => router.push("/baskets") },
          { icon: "arrow-down-left", label: "Deposit", onPress: () => router.push("/deposit") },
          { icon: "gift", label: "Gift", onPress: () => router.push("/gift") },
          { icon: "swap", label: "Rebalance", onPress: () => toast({ kind: "ok", title: "Baskets rebalanced", description: "Back to target weights. Gas-free." }) },
        ]}
      />
      <Section title="Your baskets" action={{ label: "See all", onPress: () => router.push("/portfolio") }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 px-4">
          {positions.map((p, i) => (
            <BasketCard key={p.basketId} basket={p.basket} tone={i === 1 ? "accent" : "default"} className="w-68" />
          ))}
        </ScrollView>
      </Section>
      <Section title="Trending" action={{ label: "See all", onPress: () => router.push("/baskets") }}>
        <View>
          {trending.map((b) => (
            <BasketRow key={b.id} basket={b} size={24} detail={`${b.holders.toLocaleString("en-US")} holders`} />
          ))}
        </View>
      </Section>
    </Screen>
  );
}
