import { View } from "react-native";
import { Carousel } from "@/components/layout/Carousel";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketMiniCard } from "@/components/market/BasketMiniCard";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { useToast } from "@/components/toasts/toast-context";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { BalanceChart } from "@/features/portfolio/BalanceChart";
import { TodayMovers } from "@/features/portfolio/TodayMovers";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { formatUsd } from "@/lib/format";
import { useRebalanceAll } from "@/services/orders";
import { useExposure, usePortfolio, usePortfolioSeries, usePositions } from "@/services/portfolio";

// Portfolio is the detail: total, today's movers, the chart, each basket, recurring buys and the by-stock split.
export default function PortfolioScreen() {
  const toast = useToast();
  const portfolio = usePortfolio();
  const positions = usePositions();
  const exposure = useExposure();
  const series = usePortfolioSeries();
  const rebalance = useRebalanceAll();
  const stockCount = new Set(positions.flatMap((p) => p.basket.allocation.map((a) => a.label))).size;
  return (
    <Screen backdrop header={<MainAppBar title="Portfolio" />}>
      <PortfolioHeader
        label="Total value"
        value={portfolio.value}
        change={portfolio.change}
        changePct={portfolio.changePct}
      />
      <TodayMovers />
      <BalanceChart series={series} />
      <Section
        title="Baskets"
        action={{
          label: "Rebalance",
          icon: "swap",
          onPress: () => {
            rebalance(positions.map((p) => p.basketId)).catch(() => toast({ kind: "err", title: "Couldn’t rebalance", description: "Try again in a moment." }));
            toast({ kind: "ok", title: "Rebalancing your baskets", description: "Back to target weights. Gas-free." });
          },
        }}
      >
        <Carousel>
          {positions.map((p) => (
            <BasketMiniCard
              key={p.basketId}
              basket={p.basket}
              headline={formatUsd(p.value)}
              detail={
                <View className="gap-0.5">
                  <Delta value={p.returnPct} period="all time" size="sm" />
                  <Text className="text-small text-ink-3">{p.weight}% of portfolio</Text>
                </View>
              }
            />
          ))}
        </Carousel>
      </Section>
      <RecurringBuys items={portfolio.recurring} />
      <ExposurePanel items={exposure} stockCount={stockCount} />
    </Screen>
  );
}
