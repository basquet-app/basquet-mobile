import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { BasketChart } from "@/features/baskets/BasketChart";
import { BasketHero } from "@/features/baskets/BasketHero";
import { BasketShareMenu } from "@/features/baskets/BasketShareMenu";
import { BasketTabs } from "@/features/baskets/BasketTabs";
import { getBasket, getBasketSeries } from "@/services/catalog";
import { heldValue } from "@/services/portfolio";

// Figma basket page: header, return chart, the web's What's inside / Feed tabs, and the docked actions.
export default function BasketScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const basket = getBasket(id);
  if (!basket) return null;
  const held = heldValue(basket.id);
  const gift = () => router.push({ pathname: "/gift", params: { basketId: basket.id } });
  const buy = (side?: "sell") => router.push({ pathname: "/buy/[id]", params: side ? { id: basket.id, side } : { id: basket.id } });

  return (
    <Screen
      backdrop
      header={<AppBar left={<BackButton />} right={<BasketShareMenu basket={basket} />} />}
      footer={
        <Dock>
          <View className="flex-row gap-2.5">
            {/* Once you own it: Sell, a round Gift, then Buy. Before that: Gift and Buy. */}
            {held ? (
              <>
                <Button size="lg" variant="danger" className="flex-1" onPress={() => buy("sell")}>
                  Sell
                </Button>
                <Button size="lg" variant="secondary" icon="gift" label="Gift" onPress={gift} />
              </>
            ) : (
              <Button size="lg" variant="secondary" icon="gift" className="flex-1" onPress={gift}>
                Gift
              </Button>
            )}
            <Button size="lg" className="flex-1" onPress={() => buy()}>
              Buy
            </Button>
          </View>
        </Dock>
      }
    >
      <BasketHero basket={basket} />
      <BasketChart series={getBasketSeries(basket)} />
      <BasketTabs basket={basket} />
    </Screen>
  );
}
