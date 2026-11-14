import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { errorCode } from "@/api/optional";
import { intentKeys } from "@/lib/intent-keys";
import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { GlassList } from "@/components/layout/GlassList";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Chip } from "@/components/ui/Chip";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { GIFT_AMOUNTS } from "@/constants/gifts";
import { formatUsdShort } from "@/lib/format";
import { useSendGift } from "@/services/gifts";
import type { Basket } from "@/types/basket";
import { GiftBasketRow } from "./GiftBasketRow";
import { GiftHero } from "./GiftHero";

export type SentSummary = { to: string; amount: number; basketName: string; code: string };

type GiftFormProps = { baskets: Basket[]; initialBasketId?: string; initialTo?: string; onSent: (summary: SentSummary) => void };

// Send a gift: a live hero (logos, amount, basket), amount chips, the basket picker, who it's for; swipe to send.
export function GiftForm({ baskets, initialBasketId, initialTo = "", onSent }: GiftFormProps) {
  const [basketId, setBasketId] = useState(initialBasketId);
  const [amount, setAmount] = useState(25);
  const [to, setTo] = useState(initialTo);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [messageError, setMessageError] = useState<string | undefined>();
  const sendGift = useSendGift();
  const [keys] = useState(intentKeys);
  const client = useQueryClient();
  const basket = baskets.find((b) => b.id === basketId) ?? baskets[0];

  // A handle sends it to that person; leaving it empty makes a link you can share with anyone.
  const handle = to.trim().replace(/^@/, "");
  async function send() {
    setSending(true);
    setError(undefined);
    setMessageError(undefined);
    try {
      const request = { basketId: basket.id, amount, toHandle: handle || undefined, message: message.trim() };
      const gift = await sendGift(request, keys.for(JSON.stringify(request)));
      keys.settled();
      onSent({ to: handle ? `@${handle}` : "a link", amount, basketName: basket.name, code: gift.code });
    } catch (e) {
      // Refreshing your account flips the sheet to the not-eligible state.
      if (errorCode(e) === "not_eligible") client.invalidateQueries({ queryKey: ["me"] });
      const text = e instanceof Error ? e.message : "Couldn’t send the gift.";
      // A message problem belongs under the message, not under who it's for.
      if (errorCode(e) === "message_links") setMessageError(text);
      else setError(text);
      setSending(false);
    }
  }

  return (
    <Screen
      backdrop
      className="gap-7"
      header={<AppBar left={<BackButton />} title="Send a gift" />}
      footer={
        <Dock>
          <SwipeButton disabled={!basket} loading={sending} onConfirm={send} label={`Swipe to send ${formatUsdShort(amount)}`} />
        </Dock>
      }
    >
      <View className="gap-5">
        <GiftHero basket={basket} amount={amount} to={to.trim()} />
        <View className="flex-row flex-wrap justify-center gap-2 px-4">
          {GIFT_AMOUNTS.map((v) => (
            <Chip key={v} selected={v === amount} onPress={() => setAmount(v)}>
              {`$${v}`}
            </Chip>
          ))}
        </View>
      </View>
      <Section title="Basket">
        <GlassList radius="lg" className="mx-4">
          {baskets.map((b) => (
            <GiftBasketRow key={b.id} basket={b} selected={b.id === basket.id} onSelect={() => setBasketId(b.id)} />
          ))}
        </GlassList>
      </Section>
      <Section title="To">
        <View className="gap-4 px-4">
          <TextField placeholder="@handle" value={to} onChangeText={setTo} autoCapitalize="none" error={error} hint="Leave it empty to get a link. Anyone who has the link can claim it." />
          <TextField placeholder="Message (optional)" value={message} onChangeText={setMessage} error={messageError} />
        </View>
      </Section>
    </Screen>
  );
}
