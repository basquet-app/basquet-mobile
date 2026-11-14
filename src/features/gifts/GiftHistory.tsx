import { useState } from "react";
import { Pressable, View } from "react-native";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import type { ReceivedGift, SentGift } from "@/types/gift";
import { GiftRow } from "./GiftRow";
import { GiftRowSkeleton } from "./GiftRowSkeleton";
import { sentHeadline } from "./GiftWaiting";

const TABS = ["received", "sent"] as const;

// Claimed gifts under Received / Sent, with how each is doing since; waiting ones live above in GiftWaiting.
export function GiftHistory({ sent, received, loading }: { sent: SentGift[]; received: ReceivedGift[]; loading?: boolean }) {
  const [picked, setTab] = useState<(typeof TABS)[number] | null>(null);
  const tab = picked ?? (received.length || !sent.length ? "received" : "sent");
  if (!loading && !sent.length && !received.length) return null;
  return (
    <View className="gap-1 px-4">
      <View className="flex-row items-center justify-between pb-1">
        <Text className="text-section font-semibold">Past gifts</Text>
        <View className="flex-row gap-4">
          {TABS.map((t) => (
            <Pressable key={t} onPress={() => setTab(t)} hitSlop={8}>
              <Text className={cn("text-control capitalize", tab === t ? "font-semibold" : "font-medium text-ink-3")}>{t}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      {loading ? (
        <SkeletonGroup className="gap-2">
          <GiftRowSkeleton />
          <GiftRowSkeleton />
        </SkeletonGroup>
      ) : null}
      {tab === "received"
        ? received.map((g) => <GiftRow key={g.id} person={g.from} headline={`From ${g.from.name.split(" ")[0]}`} basketName={g.basketName} items={g.items} when={g.when} amount={g.amount} value={g.value} />)
        : sent.map((g) => <GiftRow key={g.id} person={g.to} headline={sentHeadline(g)} basketName={g.basketName} items={g.items} when={g.when} amount={g.amount} value={g.value} />)}
      {(tab === "received" ? received : sent).length || loading ? null : <Text className="py-6 text-center text-small text-ink-3">Gifts show up here once they’re claimed.</Text>}
    </View>
  );
}
