import { useRouter } from "expo-router";
import { EmptyState } from "@/components/ui/EmptyState";
import { View } from "react-native";
import { Carousel } from "@/components/layout/Carousel";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketMiniCard } from "@/components/market/BasketMiniCard";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { BalanceChart } from "@/features/portfolio/BalanceChart";
import { TodayMovers } from "@/features/portfolio/TodayMovers";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { formatUsd } from "@/lib/format";
import { useRebalance } from "@/features/portfolio/useRebalance";
import { useAllTrades, useExposure, usePortfolio, usePortfolioSeries, usePortfolioSeriesDays, usePositions } from "@/services/portfolio";

// Portfolio is the detail: total, today's movers, the chart, each basket, recurring buys and the by-stock split.
export default function PortfolioScreen() {
  const router = useRouter();
  const portfolio = usePortfolio();
  const positions = usePositions();
  const rebalance = useRebalance(positions.map((p) => p.basketId));
  const exposure = useExposure();
  const series = usePortfolioSeries();
  const days = usePortfolioSeriesDays();
  const trades = useAllTrades();
  const stockCount = new Set(positions.flatMap((p) => p.basket.allocation.map((a) => a.label))).size;
  return (
    <Screen backdrop header={<MainAppBar title="Portfolio" />}>
      <PortfolioHeader
        label="Total value"
        value={portfolio.value}
        change={portfolio.change}
        changePct={portfolio.changePct} onRetry={portfolio.retry}
      />
      <TodayMovers />
      <BalanceChart series={series} days={days} trades={trades} current={portfolio.value} />
      <Section
        title="Baskets"
        action={{
          label: "Rebalance",
          icon: "swap",
          onPress: rebalance,
        }}
      >
        {positions.length ? (
          <Carousel>
            {positions.map((p) => (
              <BasketMiniCard
                key={p.basketId}
                basket={p.basket}
                headline={formatUsd(p.value)}
                up={p.returnPct >= 0}
                detail={
                  <View className="gap-0.5">
                    <Delta value={p.returnPct} period="all time" size="sm" />
                    <Text className="text-small text-ink-3">{p.weight}% of portfolio</Text>
                  </View>
                }
              />
            ))}
          </Carousel>
        ) : (
          <EmptyState size="card" icon="basket" title="No baskets yet" line="Buy a basket from $5 and it shows up here with its value and return." action={{ label: "Explore baskets", onPress: () => router.push("/baskets") }} />
        )}
      </Section>
      <RecurringBuys items={portfolio.recurring} />
      <ExposurePanel items={exposure} stockCount={stockCount} />
    </Screen>
  );
}
