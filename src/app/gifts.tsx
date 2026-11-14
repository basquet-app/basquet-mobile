import { View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { BasketRow } from "@/components/market/BasketRow";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Kicker } from "@/components/ui/Kicker";
import { HolderCount } from "@/components/market/HolderCount";
import { Skeleton } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { GiftHistory } from "@/features/gifts/GiftHistory";
import { GiftWaiting } from "@/features/gifts/GiftWaiting";
import { SendAgain } from "@/features/gifts/SendAgain";
import { formatUsdShort } from "@/lib/format";
import { trendingBaskets, useBaskets } from "@/services/catalog";
import { useGiftsPending, useReceivedGifts, useSentGifts } from "@/services/gifts";

// Gifts: a summary, then what needs doing (gifts waiting for you, then yours waiting to be claimed), send again, past gifts and ideas.
export default function GiftsScreen() {
  const router = useRouter();
  const sent = useSentGifts();
  const received = useReceivedGifts();
  const loading = useGiftsPending();
  const popular = trendingBaskets(useBaskets(), 3);
  const total = sent.reduce((sum, g) => sum + g.amount, 0);
  const receivedTotal = received.reduce((sum, g) => sum + g.amount, 0);
  const people = sent.map((g) => g.to).filter((p) => p.handle).filter((p, i, all) => all.findIndex((q) => q.handle === p.handle) === i);
  return (
    <Screen header={<AppBar left={<BackButton />} title="Gifts" />} bottom="none">
      {/* A compact summary: what you've given and received, and a new gift. */}
      <View className="mx-4 gap-4 rounded-lg border border-glass-line bg-glass p-5">
        <View className="flex-row gap-6">
          <View className="flex-1 gap-0.5">
            <Kicker>Sent</Kicker>
            {loading ? <Skeleton line="heading" className="w-20" /> : <Text className="text-heading font-semibold tabular-nums">{formatUsdShort(total)}</Text>}
            <Text className="text-small text-ink-3">{sent.length === 1 ? "1 gift" : `${sent.length} gifts`}</Text>
          </View>
          <View className="flex-1 gap-0.5">
            <Kicker>Received</Kicker>
            {loading ? <Skeleton line="heading" className="w-20" /> : <Text className="text-heading font-semibold tabular-nums">{formatUsdShort(receivedTotal)}</Text>}
            <Text className="text-small text-ink-3">{received.length === 1 ? "1 gift" : `${received.length} gifts`}</Text>
          </View>
        </View>
        <Button icon="gift" onPress={() => router.push("/gift")}>
          Send a basket
        </Button>
      </View>
      <GiftWaiting forYou={received.filter((g) => g.status === "ready")} fromYou={sent.filter((g) => g.status === "pending")} />
      <SendAgain people={people} />
      <GiftHistory sent={sent.filter((g) => g.status === "claimed")} received={received.filter((g) => g.status === "claimed")} loading={loading} />
      <Section title="Popular to gift">
        <View>
          {popular.map((b) => (
            <BasketRow
              key={b.id}
              basket={b}
              detail={<HolderCount count={b.holders} />}
              trailing={
                <View className="flex-row items-center gap-3">
                  <Delta value={b.returnPct} size="sm" />
                  <Button size="sm" variant="tertiary" onPress={() => router.push({ pathname: "/gift", params: { basketId: b.id } })}>
                    Gift
                  </Button>
                </View>
              }
            />
          ))}
        </View>
      </Section>
    </Screen>
  );
}
