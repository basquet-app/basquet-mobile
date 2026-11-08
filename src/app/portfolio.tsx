import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketRow } from "@/components/market/BasketRow";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Delta } from "@/components/ui/Delta";
import { Money } from "@/components/ui/Money";
import { Text } from "@/components/ui/Text";
import { BalanceChange } from "@/components/wallet/BalanceChange";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { formatUsd } from "@/lib/format";
import { getExposure, getPortfolio, getPositions } from "@/services/portfolio";

// The web phone Portfolio: total value, your baskets, recurring buys and exposure by stock.
export default function PortfolioScreen() {
  const portfolio = getPortfolio();
  const positions = getPositions();
  const stockCount = new Set(positions.flatMap((p) => p.basket.allocation.map((a) => a.label))).size;
  return (
    <Screen header={<AppBar left={<BackButton />} title="Portfolio" />} bottom="none" className="gap-6">
      <View className="gap-2 px-4">
        <Text className="text-small text-ink-2">Total value</Text>
        <Money value={portfolio.value} size="display-xl" />
        <BalanceChange value={portfolio.changePct} amount={portfolio.change} />
      </View>
      <Section title="Baskets">
        <View>
          {positions.map((p) => (
            <BasketRow
              key={p.basketId}
              basket={p.basket}
              size={32}
              detail={`${p.basket.allocation.length} stocks · ${p.weight}%`}
              trailing={
                <View className="items-end">
                  <Text className="font-semibold">{formatUsd(p.value)}</Text>
                  <Delta value={p.returnPct} size="sm" />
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
