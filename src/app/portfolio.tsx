import { View } from "react-native";
import { useRouter } from "expo-router";
import { AllocationBar } from "@/components/charts/AllocationBar";
import { Glass } from "@/components/layout/Glass";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { Spheres } from "@/components/market/Spheres";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Money } from "@/components/ui/Money";
import { Text } from "@/components/ui/Text";
import { DeltaPill } from "@/components/wallet/DeltaPill";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { getExposure, getPortfolio, getPositions } from "@/services/portfolio";

// Figma Portfolio (opened from the Menu on the web): total, how it splits across baskets, each basket, recurring buys; plus the web's by-stock view.
export default function PortfolioScreen() {
  const router = useRouter();
  const toast = useToast();
  const portfolio = getPortfolio();
  const positions = getPositions();
  const stockCount = new Set(positions.flatMap((p) => p.basket.allocation.map((a) => a.label))).size;
  const split = positions.map((p, i) => ({ label: p.basket.name, weight: p.weight, color: (i + 1) as 1 | 2 | 3 }));
  return (
    <Screen
      backdrop
      bottom="none"
      header={
        <AppBar
          left={<BackButton />}
          title="Portfolio"
          right={<Button variant="tertiary" icon="sliders" label="Rebalance" className="size-11" onPress={() => toast({ kind: "ok", title: "Baskets rebalanced", description: "Back to target weights. Gas-free." })} />}
        />
      }
    >
      <View className="gap-2 px-4">
        <Text className="text-small text-ink-2">Total value</Text>
        <Money value={portfolio.value} size="display-xl" />
        <DeltaPill pct={portfolio.changePct} amount={portfolio.change} period="This year" />
      </View>
      <Glass className="mx-4 p-5">
        <AllocationBar items={split} />
      </Glass>
      <GlassList radius="lg" className="mx-4">
        {positions.map((p) => (
          <GlassRow
            key={p.basketId}
            icon={<Spheres items={p.basket.allocation.slice(0, 2)} size={28} />}
            title={p.basket.name}
            detail={`${p.basket.allocation.length} stocks`}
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
      <RecurringBuys items={portfolio.recurring} />
      <ExposurePanel items={getExposure()} stockCount={stockCount} />
    </Screen>
  );
}
