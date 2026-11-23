import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusView } from "@/components/dialogs/StatusView";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { toMoney } from "@/api/mappers";
import { errorCode } from "@/api/optional";
import { useSignOut } from "@/features/auth/useSignOut";
import { useIsGuest } from "@/features/auth/guest";
import { ClaimHero } from "@/features/gifts/ClaimHero";
import { ClaimReady } from "@/features/gifts/ClaimReady";
import { ClaimSkeleton } from "@/features/gifts/ClaimSkeleton";
import { GiftClaimed } from "@/features/gifts/GiftClaimed";
import { claimState, GONE } from "@/features/gifts/claim-state";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { useGoBack } from "@/hooks/useGoBack";
import { formatUsd } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { rememberGift } from "@/lib/pending-gift";
import { useBaskets } from "@/services/catalog";
import { useClaimGift, useGift } from "@/services/gifts";
import { useMe } from "@/services/session";

// Where an app.basquet.trade/gift link lands in the app: see the gift, then claim it (guests sign in first).
export default function ClaimGiftScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const router = useRouter();
  const goBack = useGoBack();
  const toast = useToast();
  const guest = useIsGuest();
  const me = useMe();
  const query = useGift(code);
  const claimGift = useClaimGift();
  const allowed = useTradeGuard({ needsKey: false });
  const [busy, setBusy] = useState(false);
  // After claiming: whether the gift's buy has filled yet (null until claimed).
  const [done, setDone] = useState<{ pending: boolean } | null>(null);
  const [wrongEmail, setWrongEmail] = useState<string | null>(null);
  const signOut = useSignOut();
  const gift = query.data;
  const basket = useBaskets().find((b) => b.id === gift?.basketId);
  const items = basket?.allocation.slice(0, 3);

  if (query.isPending || (!guest && !me)) return <ClaimSkeleton />;

  const state = claimState(gift, guest ? null : me ?? null);
  const what = gift ? `${formatUsd(toMoney(gift.amount))} of ${gift.basketName}` : "";
  const from = gift?.from ? atHandle(gift.from.handle) : "Someone";
  const close = <Button size="lg" variant="tertiary" onPress={goBack}>Close</Button>;
  // A dead link still leads somewhere: the gift's basket when we know it, otherwise the baskets list.
  const browse = (
    <>
      <Button size="lg" onPress={() => (basket ? router.replace({ pathname: "/basket/[id]", params: { id: basket.id } }) : router.replace("/baskets"))}>
        {basket ? `See ${basket.name}` : "Browse baskets"}
      </Button>
      {close}
    </>
  );

  const claim = () => {
    if (!allowed()) return;
    setBusy(true);
    claimGift(code)
      .then((order) => setDone({ pending: order.status !== "filled" }))
      .catch((e: Error) => (errorCode(e) === "wrong_email" ? setWrongEmail(e.message) : toast({ kind: "err", title: "Couldn’t claim the gift", description: e.message })))
      .finally(() => setBusy(false));
  };

  if (done && gift)
    return (
      <GiftClaimed
        amount={toMoney(gift.amount)}
        basketName={gift.basketName}
        basket={basket}
        from={gift.from}
        message={gift.message}
        pending={done.pending}
        onOpen={() => router.replace({ pathname: "/basket/[id]", params: { id: gift.basketId } })}
        onDone={() => router.replace("/")}
      />
    );
  // An email gift opened while signed in with another address: say so, and offer to sign in with the right one.
  if (wrongEmail)
    return (
      <StatusView
        kind="info"
        icon="gift"
        title="This gift is for another email"
        description={wrongEmail}
        actions={
          <>
            <Button size="lg" onPress={() => signOut().then(() => (rememberGift(code), router.replace("/sign-in")))}>Sign in with another email</Button>
            {close}
          </>
        }
      />
    );
  if (state === "missing") return <StatusView kind="err" icon="gift" title="This gift link doesn’t work" description="Check the link with whoever sent it, or ask them for a new one." actions={browse} />;
  if (state === "claimed") return <StatusView kind="info" icon="gift" title="This gift was already claimed" description="Each gift link works once." actions={browse} />;
  if (state === "gone") return <StatusView kind="info" icon="gift" title="This gift is no longer available" description={GONE[gift!.status] ?? ""} actions={browse} />;

  // Waiting for you (or for you to sign in): the full gift page with Claim docked.
  if (gift && (state === "ready" || state === "guest"))
    return (
      <ClaimReady
        from={gift.from}
        amount={toMoney(gift.amount)}
        basketName={gift.basketName}
        basket={basket}
        message={gift.message}
        guest={state === "guest"}
        busy={busy}
        onClaim={claim}
        onSignIn={() => (rememberGift(code), router.push("/sign-in"))}
        onLater={goBack}
      />
    );

  const description = state === "yours" ? "This is your gift. It’s waiting for someone to claim it." : `This gift is for ${atHandle(gift!.to!.handle)}.`;
  return (
    <StatusView
      kind="ok"
      icon="gift"
      visual={<ClaimHero items={items} />}
      title={state === "yours" ? what : `${from} sent you ${what}`}
      description={description}
      actions={close}
    >
      {gift?.message ? <Text className="max-w-85 text-center text-control italic text-ink-2">“{gift.message}”</Text> : null}
    </StatusView>
  );
}
