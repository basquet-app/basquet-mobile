import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AllocationBar } from "@/components/charts/AllocationBar";
import { Dock } from "@/components/layout/Dock";
import { Glass } from "@/components/layout/Glass";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { BasketChart } from "@/features/baskets/BasketChart";
import { BasketFeed } from "@/features/baskets/BasketFeed";
import { BasketHero } from "@/features/baskets/BasketHero";
import { BasketShareMenu } from "@/features/baskets/BasketShareMenu";
import { getBasket, getBasketSeries } from "@/services/catalog";
import { heldValue } from "@/services/portfolio";

// Figma basket page: header, return chart, What's inside panel, the web's basket feed, and the docked actions.
export default function BasketScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const basket = getBasket(id);
  if (!basket) return null;
  const held = heldValue(basket.id);
  const buy = (side?: "sell") => router.push({ pathname: "/buy/[id]", params: side ? { id: basket.id, side } : { id: basket.id } });

  return (
    <Screen
      backdrop
      header={<AppBar left={<BackButton />} right={<BasketShareMenu basket={basket} />} />}
      footer={
        <Dock>
          <View className="flex-row gap-2.5">
            {/* Sell replaces Gift once you own the basket (a web change); Gift stays in the ⋯ menu. */}
            {held ? (
              <Button size="lg" variant="danger" className="flex-1" onPress={() => buy("sell")}>
                Sell
              </Button>
            ) : (
              <Button size="lg" variant="secondary" icon="gift" className="flex-1" onPress={() => router.push({ pathname: "/gift", params: { basketId: basket.id } })}>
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
      <Glass className="mx-4 p-5">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-section font-semibold">What’s inside</Text>
          <Text className="text-small text-ink-2">{basket.allocation.length} stocks</Text>
        </View>
        <AllocationBar items={basket.allocation} />
      </Glass>
      <Section title="Feed">
        <View className="px-4">
          <BasketFeed basket={basket} />
        </View>
      </Section>
    </Screen>
  );
}
