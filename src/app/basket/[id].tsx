import { useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { GasFree } from "@/components/ui/GasFree";
import { BasketFeed } from "@/features/baskets/BasketFeed";
import { BasketHero } from "@/features/baskets/BasketHero";
import { BasketShareMenu } from "@/features/baskets/BasketShareMenu";
import { BasketStockRow } from "@/features/baskets/BasketStockRow";
import { getBasket, getBasketSeries, getBasketStocks } from "@/services/catalog";
import { heldValue } from "@/services/portfolio";

const TABS = ["What’s inside", "Feed"];

// The web phone basket page: hero, price chart, What's inside / Feed, and Buy (plus Sell when held) docked.
export default function BasketScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [tab, setTab] = useState(TABS[0]);
  const basket = getBasket(id);
  if (!basket) return null;
  const held = heldValue(basket.id);
  const weight = (ticker: string) => basket.allocation.find((a) => a.label === ticker)?.weight ?? 0;

  return (
    <View className="flex-1">
      <Screen header={<AppBar left={<BackButton />} right={<BasketShareMenu basket={basket} />} />} bottom="dock" className="gap-10">
        <BasketHero basket={basket} />
        <PerformanceChart series={getBasketSeries(basket)} defaultRange="1Y" />
        <View className="gap-3 px-4">
          <SegmentedControl options={TABS} value={tab} onChange={setTab} className="self-start" />
          {tab === TABS[0] ? (
            <View>
              {getBasketStocks(basket).map((s) => (
                <BasketStockRow key={s.ticker} stock={s} weight={weight(s.ticker)} />
              ))}
            </View>
          ) : (
            <BasketFeed basket={basket} />
          )}
        </View>
      </Screen>
      <Dock>
        <View className="flex-row gap-2.5">
          {held ? (
            <Button size="lg" variant="danger" className="flex-1" onPress={() => router.push({ pathname: "/buy/[id]", params: { id: basket.id, side: "sell" } })}>
              Sell
            </Button>
          ) : null}
          <Button size="lg" className="flex-1" onPress={() => router.push({ pathname: "/buy/[id]", params: { id: basket.id } })}>
            Buy
          </Button>
        </View>
        <View className="items-center">
          <GasFree />
        </View>
      </Dock>
    </View>
  );
}
