import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketMiniCard } from "@/components/market/BasketMiniCard";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { BalanceChart } from "@/features/portfolio/BalanceChart";
import { TodayMovers } from "@/features/portfolio/TodayMovers";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { formatUsd } from "@/lib/format";
import { getExposure, getPortfolio, getPortfolioSeries, getPositions } from "@/services/portfolio";

// Portfolio is the detail: total, today's movers, the chart, each basket, recurring buys and the by-stock split.
export default function PortfolioScreen() {
  const toast = useToast();
  const portfolio = getPortfolio();
  const positions = getPositions();
  const stockCount = new Set(positions.flatMap((p) => p.basket.allocation.map((a) => a.label))).size;
  return (
    <Screen
      backdrop
      header={
        <MainAppBar
          title="Portfolio"
          action={
            <Button
              variant="tertiary"
              size="sm"
              icon="sliders"
              label="Rebalance"
              onPress={() =>
                toast({
                  kind: "ok",
                  title: "Baskets rebalanced",
                  description: "Back to target weights. Gas-free.",
                })
              }
            />
          }
        />
      }
    >
      <PortfolioHeader label="Total value" value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />
      <TodayMovers />
      <BalanceChart series={getPortfolioSeries()} />
      <Section title="Baskets">
        <View className="gap-3 px-4">
          {positions.map((p) => (
            <BasketMiniCard
              key={p.basketId}
              basket={p.basket}
              headline={formatUsd(p.value)}
              className="w-full"
              detail={
                <View className="flex-row items-center gap-2">
                  <Delta value={p.returnPct} period="all time" size="sm" />
                  <Text className="text-small text-ink-3">· {p.weight}% of portfolio</Text>
                </View>
              }
            />
          ))}
        </View>
      </Section>
      <RecurringBuys items={portfolio.recurring} />
      <ExposurePanel items={getExposure()} stockCount={stockCount} />
    </Screen>
  );
}
