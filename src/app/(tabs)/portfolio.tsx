import { View } from "react-native";
import { useRouter } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { Spheres } from "@/components/market/Spheres";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Money } from "@/components/ui/Money";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { BalanceChart } from "@/features/portfolio/BalanceChart";
import { TodayMovers } from "@/features/portfolio/TodayMovers";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { getExposure, getPortfolio, getPortfolioSeries, getPositions } from "@/services/portfolio";

// Portfolio is the detail: total, today's movers, the chart, each basket, recurring buys and the by-stock split.
export default function PortfolioScreen() {
  const router = useRouter();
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
        <GlassList radius="lg" className="mx-4">
          {positions.map((p) => (
            <GlassRow
              key={p.basketId}
              icon={<Spheres items={p.basket.allocation.slice(0, 3)} size={28} />}
              title={p.basket.name}
              detail={`${p.basket.allocation.length} stocks · ${p.weight}%`}
              onPress={() => router.push(`/basket/${p.basketId}`)}
              end={
                <View className="items-end">
                  <Money value={p.value} size="lead" />
                  <Delta value={p.returnPct} size="sm" />
                </View>
              }
            />
          ))}
        </GlassList>
      </Section>
      <RecurringBuys items={portfolio.recurring} />
      <ExposurePanel items={getExposure()} stockCount={stockCount} />
    </Screen>
  );
}
