import { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusView } from "@/components/dialogs/StatusView";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { toMoney } from "@/api/mappers";
import { useIsGuest } from "@/features/auth/guest";
import { ClaimHero } from "@/features/gifts/ClaimHero";
import { claimState, GONE } from "@/features/gifts/claim-state";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { useGoBack } from "@/hooks/useGoBack";
import { formatUsd } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { rememberGift } from "@/lib/pending-gift";
import { useBaskets } from "@/services/catalog";
import { useClaimGift, useDeclineGift, useGift } from "@/services/gifts";
import { useMe } from "@/services/session";

// Where an app.basquet.trade/gift link lands in the app: see the gift, then claim or return it (guests sign in first).
export default function ClaimGiftScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const router = useRouter();
  const goBack = useGoBack();
  const toast = useToast();
  const guest = useIsGuest();
  const me = useMe();
  const query = useGift(code);
  const claimGift = useClaimGift();
  const declineGift = useDeclineGift();
  const allowed = useTradeGuard();
  const [busy, setBusy] = useState<"claim" | "decline" | null>(null);
  const [done, setDone] = useState<"claimed" | "declined" | null>(null);
  const gift = query.data;
  const items = useBaskets().find((b) => b.id === gift?.basketId)?.allocation.slice(0, 3);

  if (query.isPending || (!guest && !me))
    return (
      <View className="flex-1 items-center justify-center bg-canvas">
        <ActivityIndicator />
      </View>
    );

  const state = claimState(gift, guest ? null : me ?? null);
  const what = gift ? `${formatUsd(toMoney(gift.amount))} of ${gift.basketName}` : "";
  const from = gift?.from ? atHandle(gift.from.handle) : "Someone";
  const close = <Button size="lg" variant="tertiary" onPress={goBack}>Close</Button>;

  const act = (kind: "claim" | "decline") => {
    if (kind === "claim" && !allowed()) return;
    setBusy(kind);
    (kind === "claim" ? claimGift(code) : declineGift(code))
      .then(() => setDone(kind === "claim" ? "claimed" : "declined"))
      .catch((e: Error) => toast({ kind: "err", title: kind === "claim" ? "Couldn’t claim the gift" : "Couldn’t return the gift", description: e.message }))
      .finally(() => setBusy(null));
  };

  if (done === "claimed")
    return <StatusView kind="ok" icon="gift" title="It’s yours" description={`${gift?.basketName} is being added to your portfolio.`} actions={<Button size="lg" onPress={() => router.replace("/")}>Go to portfolio</Button>} />;
  if (done === "declined") return <StatusView kind="ok" icon="gift" title="Gift returned" description={`${from} has their money back. We let them know.`} actions={close} />;
  if (state === "missing") return <StatusView kind="err" icon="gift" title="This gift link doesn’t work" description="Check the link with whoever sent it." actions={close} />;
  if (state === "claimed") return <StatusView kind="info" icon="gift" title="This gift was already claimed" description="Each gift link works once." actions={close} />;
  if (state === "gone") return <StatusView kind="info" icon="gift" title="This gift is no longer available" description={GONE[gift!.status] ?? ""} actions={close} />;

  const description =
    state === "yours" ? "This is your gift. It’s waiting for someone to claim it." : state === "someone-else" ? `This gift is for ${atHandle(gift!.to!.handle)}.` : `A basket of stocks, bought for you when you claim it.`;
  return (
    <StatusView
      kind="ok"
      icon="gift"
      visual={<ClaimHero items={items} />}
      title={state === "yours" ? what : `${from} sent you ${what}`}
      description={description}
      actions={
        state === "guest" ? (
          <>
            <Button size="lg" onPress={() => (rememberGift(code), router.push("/sign-in"))}>Sign in to claim</Button>
            {close}
          </>
        ) : state === "ready" ? (
          <>
            <Button size="lg" icon="gift" loading={busy === "claim"} disabled={!!busy} onPress={() => act("claim")}>Claim gift</Button>
            <Button size="lg" variant="tertiary" loading={busy === "decline"} disabled={!!busy} onPress={() => act("decline")}>{`Return it to ${from}`}</Button>
            <Button variant="ghost" onPress={goBack}>Not now</Button>
          </>
        ) : (
          close
        )
      }
    >
      {gift?.message ? <Text className="max-w-85 text-center text-control italic text-ink-2">“{gift.message}”</Text> : null}
    </StatusView>
  );
}
