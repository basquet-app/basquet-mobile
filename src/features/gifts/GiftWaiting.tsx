import { useRouter } from "expo-router";
import { View } from "react-native";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import type { ReceivedGift, SentGift } from "@/types/gift";
import { GiftRow } from "./GiftRow";
import { PendingGiftMenu } from "./PendingGiftMenu";

const sentHeadline = (g: SentGift) => (g.to.handle ? `To ${g.to.name.split(" ")[0]}` : g.toEmail ? `To ${g.toEmail}` : "Gift link");

// What needs doing, first: gifts waiting for you (Claim opens the full gift), then the ones you sent that nobody has claimed yet.
export function GiftWaiting({ forYou, fromYou }: { forYou: ReceivedGift[]; fromYou: SentGift[] }) {
  const router = useRouter();
  return (
    <>
      {forYou.length ? (
        <Section title={`Waiting for you · ${forYou.length}`}>
          <View className="mx-4 rounded-lg border border-lime/30 bg-glass px-4">
            {forYou.map((g) => (
              <GiftRow
                key={g.id}
                person={g.from}
                headline={`From ${g.from.name.split(" ")[0]}`}
                basketName={g.basketName}
                items={g.items}
                when={g.when}
                amount={g.amount}
                action={
                  <Button size="sm" icon="gift" onPress={() => g.code && router.push({ pathname: "/claim/[code]", params: { code: g.code } })}>
                    Claim
                  </Button>
                }
              />
            ))}
          </View>
        </Section>
      ) : null}
      {fromYou.length ? (
        <Section title={`Waiting to be claimed · ${fromYou.length}`}>
          <View className="px-4">
            {fromYou.map((g) => (
              <GiftRow
                key={g.id}
                person={g.to}
                headline={sentHeadline(g)}
                basketName={g.basketName}
                items={g.items}
                when={g.when}
                amount={g.amount}
                pendingNote={g.expiresIn ? `${g.expiresIn} left` : "Waiting"}
                action={<PendingGiftMenu gift={g} />}
              />
            ))}
          </View>
        </Section>
      ) : null}
    </>
  );
}

export { sentHeadline };
