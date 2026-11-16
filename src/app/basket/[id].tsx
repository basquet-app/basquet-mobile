import { useGoBack } from "@/hooks/useGoBack";
import { StatusView } from "@/components/dialogs/StatusView";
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
import { BasketSkeleton } from "@/features/baskets/BasketSkeleton";
import { BookmarkButton } from "@/features/baskets/BookmarkButton";
import { BasketTabs } from "@/features/baskets/BasketTabs";
import { useBasket, useBasketMissing, useBasketSeries, useBasketSeriesDays } from "@/services/catalog";
import { useIsGuest } from "@/features/auth/guest";
import { useHeldPosition, useTradeDays } from "@/services/portfolio";
import { HoldingSummary } from "@/features/baskets/HoldingSummary";
import { useCurrentUser } from "@/services/session";
import { isCurated } from "@/lib/curated";
import { HolderRebalance } from "@/features/rebalance/HolderRebalance";

// Figma basket page: header, return chart, the web's What's inside / Feed tabs, and the docked actions.
export default function BasketScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const basket = useBasket(id);
  const position = useHeldPosition(id);
  const held = position?.value;
  const series = useBasketSeries(id);
  const days = useBasketSeriesDays(id);
  const trades = useTradeDays(id);
  const me = useCurrentUser();
  const missing = useBasketMissing(id);
  const goBack = useGoBack();
  const guest = useIsGuest();
  if (!basket && missing) return <StatusView kind="err" icon="basket" title="We couldn’t find that basket" description="The link may be old or mistyped." actions={<Button size="lg" onPress={goBack}>Go back</Button>} />;
  if (!basket) return <BasketSkeleton series={series} />;
  const buy = (side?: "sell") => router.push({ pathname: "/buy/[id]", params: side ? { id: basket.id, side } : { id: basket.id } });

  return (
    <Screen
      backdrop
      header={
        <AppBar
          left={<BackButton />}
          right={
            <View className="flex-row gap-2">
              {guest ? null : <BookmarkButton basket={basket} />}
              <BasketShareMenu basket={basket} guest={guest} canEdit={Boolean(me.handle) && basket.curator.handle === me.handle && !isCurated(basket)} />
            </View>
          }
        />
      }
      footer={
        <Dock>
          {/* Signed out, the page is for looking: one action, to sign in. */}
          {guest ? (
            <Button size="lg" onPress={() => router.push("/sign-in")}>
              Sign in to buy
            </Button>
          ) : (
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
          )}
        </Dock>
      }
    >
      <BasketHero basket={basket} />
      {position ? <HoldingSummary position={position} /> : null}
      <BasketChart series={series} days={days} trades={trades} />
      {/* Under the chart, so the price line stays in view; the card is a nudge, not the headline. */}
      {held ? <HolderRebalance basketId={basket.id} /> : null}
      <BasketTabs basket={basket} />
    </Screen>
  );
}
