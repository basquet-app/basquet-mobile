import { EmptyState } from "@/components/ui/EmptyState";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { useClaimGift } from "@/services/gifts";
import { Button } from "@/components/ui/Button";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import type { ReceivedGift, SentGift } from "@/types/gift";
import { GiftRow } from "./GiftRow";
import { GiftRowSkeleton } from "./GiftRowSkeleton";
import { PendingGiftMenu } from "./PendingGiftMenu";

const TABS = ["received", "sent"] as const;

// Received and sent gifts under text tabs; opens on Received when something is waiting to be claimed.
export function GiftHistory({ sent, received, loading }: { sent: SentGift[]; received: ReceivedGift[]; loading?: boolean }) {
  const toast = useToast();
  const claimGift = useClaimGift();
  const allowed = useTradeGuard();
  // Until you pick a tab it follows the data, so a gift that arrives after the screen opens still brings Received forward.
  const [picked, setTab] = useState<(typeof TABS)[number] | null>(null);
  const tab = picked ?? (received.some((g) => g.status === "ready") ? "received" : "sent");
  const [claimed, setClaimed] = useState<string[]>([]);
  const waiting = (g: ReceivedGift) => g.status === "ready" && !claimed.includes(g.id);
  return (
    <View className="gap-2 px-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-title font-semibold">Gift history</Text>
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
          <GiftRowSkeleton />
        </SkeletonGroup>
      ) : null}
      {tab === "received"
        ? received.map((g) => (
            <GiftRow
              key={g.id}
              person={g.from}
              headline={`${g.from.name.split(" ")[0]} sent you`}
              basketName={g.basketName}
              items={g.items}
              when={g.when}
              amount={g.amount}
              value={g.value}
              action={
                waiting(g) ? (
                  <Button
                    size="sm"
                    onPress={() => {
                      if (!g.code || !allowed()) return;
                      setClaimed([...claimed, g.id]);
                      claimGift(g.code)
                        .then(() => toast({ kind: "ok", title: "It’s yours", description: `${g.basketName} is being added to your portfolio.` }))
                        .catch((e: Error) => {
                          setClaimed((list) => list.filter((id) => id !== g.id));
                          toast({ kind: "err", title: "Couldn’t claim the gift", description: e.message });
                        });
                    }}
                  >
                    Claim
                  </Button>
                ) : undefined
              }
            />
          ))
        : sent.map((g) => (
            <GiftRow
              key={g.id}
              person={g.to}
              headline={g.to.handle ? `You sent ${g.to.name.split(" ")[0]}` : g.toEmail ? `To ${g.toEmail}` : "Gift link"}
              basketName={g.basketName}
              items={g.items}
              when={g.when}
              amount={g.amount}
              value={g.value}
              pendingNote={g.status === "pending" ? (g.expiresIn ? `Waiting · ${g.expiresIn} left` : "Waiting") : undefined}
              action={
                g.status === "pending" ? <PendingGiftMenu gift={g} /> : undefined
              }
            />
          ))}
      {(tab === "received" ? received : sent).length || loading ? null : (
        <EmptyState
          size="card"
          className="mx-0"
          icon="gift"
          title={tab === "received" ? "No gifts received yet" : "No gifts sent yet"}
          line={tab === "received" ? "When someone sends you a basket, you claim it here." : "Gifts you send show up here until they are claimed."}
        />
      )}
    </View>
  );
}
