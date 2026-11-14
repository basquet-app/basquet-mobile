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
import { SendAgain } from "@/features/gifts/SendAgain";
import { formatUsdShort } from "@/lib/format";
import { trendingBaskets, useBaskets } from "@/services/catalog";
import { useGiftsPending, useReceivedGifts, useSentGifts } from "@/services/gifts";

// The web phone Gifts page: your gifting story, send again, history and gift ideas.
export default function GiftsScreen() {
  const router = useRouter();
  const sent = useSentGifts();
  const received = useReceivedGifts();
  const loading = useGiftsPending();
  const popular = trendingBaskets(useBaskets(), 3);
  const total = sent.reduce((sum, g) => sum + g.amount, 0);
  const waiting = sent.filter((g) => g.status === "pending").length;
  const people = sent.map((g) => g.to).filter((p) => p.handle).filter((p, i, all) => all.findIndex((q) => q.handle === p.handle) === i);
  return (
    <Screen header={<AppBar left={<BackButton />} title="Gifts" />} bottom="none">
      <View className="mx-4 gap-2 rounded-lg border border-glass-line bg-glass p-5">
        <Kicker>Your gifts</Kicker>
        {loading ? (
          <>
            <Skeleton line="heading" className="w-4/5" />
            <Skeleton line="control" className="w-1/2" />
          </>
        ) : (
          <>
            {/* Unclaimed links have nobody to count yet, so "to 0 friends" is left off. */}
            <Text className="text-heading font-semibold">{sent.length ? (people.length ? `${formatUsdShort(total)} gifted to ${people.length} ${people.length === 1 ? "friend" : "friends"}` : `${formatUsdShort(total)} gifted`) : "Gift a basket of stocks"}</Text>
            <Text className="text-control text-ink-2">
              {!sent.length ? "Send a friend a basket from $5. They claim it with a link." : waiting ? `${waiting} still waiting to be claimed.` : "Every gift has been claimed."}
            </Text>
          </>
        )}
        <Button icon="gift" className="mt-3 self-start" onPress={() => router.push("/gift")}>
          New gift
        </Button>
      </View>
      <SendAgain people={people} />
      <GiftHistory sent={sent} received={received} loading={loading} />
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
