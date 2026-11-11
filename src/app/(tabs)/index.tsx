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
import { LiveTrades } from "@/features/home/LiveTrades";
import { StartCard } from "@/features/home/StartCard";
import { formatUsd } from "@/lib/format";
import { trendingBaskets, useBaskets } from "@/services/catalog";
import { useRebalanceAll } from "@/services/orders";
import { usePortfolio, usePositions } from "@/services/portfolio";

// Home is the daily glance: balance, actions, your baskets (or a $5 start), live trades, trending. The detail lives on Portfolio.
export default function HomeScreen() {
  const router = useRouter();
  const toast = useToast();
  const portfolio = usePortfolio();
  const positions = usePositions();
  const rebalance = useRebalanceAll();
  const baskets = useBaskets();
  const trending = trendingBaskets(baskets, 3, positions.map((p) => p.basketId));
  const featured = baskets.find((b) => b.featured) ?? baskets[0];
  return (
    <Screen header={<MainAppBar />} backdrop>
      <PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />
      <ActionRow
        items={[
          { icon: "plus", label: "Buy", onPress: () => router.push("/baskets") },
          { icon: "arrow-down-left", label: "Deposit", onPress: () => router.push("/deposit") },
          { icon: "gift", label: "Gift", onPress: () => router.push("/gift") },
          {
            icon: "swap",
            label: "Rebalance",
            onPress: () => {
              rebalance(positions.map((p) => p.basketId)).catch(() => toast({ kind: "err", title: "Couldn’t rebalance", description: "Try again in a moment." }));
              toast({ kind: "ok", title: "Rebalancing your baskets", description: "Back to target weights. Gas-free." });
            },
          },
        ]}
      />
      {positions.length ? (
        <Section title="Your baskets" action={{ label: "See all", onPress: () => router.push("/portfolio") }}>
          <Carousel>
            {positions.map((p) => (
              <BasketMiniCard key={p.basketId} basket={p.basket} headline={formatUsd(p.value)} detail={<Delta value={p.returnPct} period="all time" size="sm" />} />
            ))}
          </Carousel>
        </Section>
      ) : featured ? (
        <StartCard basket={featured} />
      ) : null}
      <LiveTrades />
      <TrendingBaskets baskets={trending} />
    </Screen>
  );
}
