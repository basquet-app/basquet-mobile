import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { Carousel } from "@/components/layout/Carousel";
import { Section } from "@/components/layout/Section";
import { BasketMiniCard } from "@/components/market/BasketMiniCard";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { useToast } from "@/components/toasts/toast-context";
import { Delta } from "@/components/ui/Delta";
import { ActionRow } from "@/components/wallet/ActionRow";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { BalanceChart } from "@/features/home/BalanceChart";
import { FriendsMoves } from "@/features/home/FriendsMoves";
import { GiftClaimBanner } from "@/features/home/GiftClaimBanner";
import { TodayMovers } from "@/features/home/TodayMovers";
import { formatUsd } from "@/lib/format";
import { listTrendingBaskets } from "@/services/catalog";
import { getPortfolio, getPortfolioSeries, getPositions } from "@/services/portfolio";

// Home: balance and chart, quick actions, a gift to claim, today's movers, your baskets, friends, trending.
export default function HomeScreen() {
  const router = useRouter();
  const toast = useToast();
  const portfolio = getPortfolio();
  const positions = getPositions();
  const trending = listTrendingBaskets(3, positions.map((p) => p.basketId));
  return (
    <Screen header={<MainAppBar />} backdrop>
      <PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />
      <BalanceChart series={getPortfolioSeries()} />
      <ActionRow
        items={[
          { icon: "plus", label: "Buy", onPress: () => router.push("/baskets") },
          { icon: "arrow-down-left", label: "Deposit", onPress: () => router.push("/deposit") },
          { icon: "gift", label: "Gift", onPress: () => router.push("/gift") },
          { icon: "swap", label: "Rebalance", onPress: () => toast({ kind: "ok", title: "Baskets rebalanced", description: "Back to target weights. Gas-free." }) },
        ]}
      />
      <GiftClaimBanner />
      <TodayMovers />
      <Section title="Your baskets" action={{ label: "See all", onPress: () => router.push("/portfolio") }}>
        <Carousel>
          {positions.map((p) => (
            <BasketMiniCard key={p.basketId} basket={p.basket} headline={formatUsd(p.value)} detail={<Delta value={p.returnPct} period="all time" size="sm" />} />
          ))}
        </Carousel>
      </Section>
      <FriendsMoves />
      <TrendingBaskets baskets={trending} />
    </Screen>
  );
}
