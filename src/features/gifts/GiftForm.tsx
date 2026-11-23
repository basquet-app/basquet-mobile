import { useQueryClient } from "@tanstack/react-query";
import { useRef, useState, type ComponentRef } from "react";
import { errorCode } from "@/api/optional";
import { intentKeys } from "@/lib/intent-keys";
import { ScrollView, View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { GlassList } from "@/components/layout/GlassList";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Chip } from "@/components/ui/Chip";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { Text } from "@/components/ui/Text";
import { BalanceLine } from "@/components/wallet/BalanceLine";
import { GIFT_AMOUNTS } from "@/constants/gifts";
import { formatUsdShort } from "@/lib/format";
import { useSendGift } from "@/services/gifts";
import { usePortfolio } from "@/services/portfolio";
import type { Basket } from "@/types/basket";
import { GiftBasketRow } from "./GiftBasketRow";
import { GiftHero } from "./GiftHero";
import { PeopleSuggest } from "./PeopleSuggest";

export type SentSummary = { to: string; byEmail: boolean; amount: number; basketName: string; code: string };

type Field = "amount" | "to" | "message";
const FIELD_FOR: Record<string, Field> = { message_links: "message", above_gift_limit: "amount", daily_gift_limit: "amount", insufficient_funds: "amount", below_minimum: "amount", invalid_email: "to", own_gift: "to", email_gift_limit: "to", email_gifts_off: "to" };
// Something before and after an "@": an email. "@nia" is a handle.
const EMAIL = /^[^\s@]+@[^\s@]+$/;

type GiftFormProps = { baskets: Basket[]; initialBasketId?: string; initialTo?: string; onSent: (summary: SentSummary) => void };

// Send a gift: a live hero (logos, amount, basket), amount chips, the basket picker, who it's for; swipe to send.
export function GiftForm({ baskets, initialBasketId, initialTo = "", onSent }: GiftFormProps) {
  const [basketId, setBasketId] = useState(initialBasketId);
  const [amount, setAmount] = useState(25);
  const [to, setTo] = useState(initialTo);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  // Each refusal shows under the part of the form it's about.
  const [error, setError] = useState<{ field: Field; text: string } | null>(null);
  const errorOn = (field: Field) => (error?.field === field ? error.text : undefined);
  const sendGift = useSendGift();
  const cash = usePortfolio().balance;
  const [keys] = useState(intentKeys);
  const client = useQueryClient();
  const basket = baskets.find((b) => b.id === basketId) ?? baskets[0];

  // A handle or an email sends it to that person; leaving it empty makes a link you can share with anyone.
  const email = EMAIL.test(to.trim()) ? to.trim() : "";
  const handle = email ? "" : to.trim().replace(/^@/, "");
  // Set when a suggestion was tapped, so the list steps aside until the field changes again.
  const [picked, setPicked] = useState<string | null>(null);
  const [typingTo, setTypingTo] = useState(false);
  const suggesting = typingTo && !email && picked !== handle;
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const toY = useRef(0);
  async function send() {
    setSending(true);
    setError(null);
    try {
      const request = { basketId: basket.id, amount, toHandle: handle || undefined, toEmail: email || undefined, message: message.trim() };
      const gift = await sendGift(request, keys.for(JSON.stringify(request)));
      keys.settled();
      onSent({ to: email || (handle ? `@${handle}` : "a link"), byEmail: !!email, amount, basketName: basket.name, code: gift.code });
    } catch (e) {
      // Refreshing your account flips the sheet to the not-eligible state.
      if (errorCode(e) === "not_eligible") client.invalidateQueries({ queryKey: ["me"] });
      setError({ field: FIELD_FOR[errorCode(e) ?? ""] ?? "to", text: e instanceof Error ? e.message : "Couldn’t send the gift." });
      setSending(false);
    }
  }

  return (
    <Screen
      scrollRef={scroll}
      backdrop
      className="gap-7"
      header={<AppBar left={<BackButton />} title="Send a gift" />}
      footer={
        <Dock>
          {/* Like Buy: the balance it comes from, and that an unclaimed gift isn't lost. */}
          <BalanceLine balance={cash} amount={amount} />
          <Text className="text-center text-caption text-ink-3">Not claimed in 30 days? It comes back to you.</Text>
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
        {errorOn("amount") ? <Text className="px-6 text-center text-small text-down">{errorOn("amount")}</Text> : null}
      </View>
      <Section title="Basket">
        <GlassList radius="lg" className="mx-4">
          {baskets.map((b) => (
            <GiftBasketRow key={b.id} basket={b} selected={b.id === basket.id} onSelect={() => setBasketId(b.id)} />
          ))}
        </GlassList>
      </Section>
      {/* Focusing To lifts it to the top, so the floating people list has room above the keyboard. */}
      <View onLayout={(e) => (toY.current = e.nativeEvent.layout.y)}>
        <Section title="To">
          <View className="gap-4 px-4">
            <TextField
              label="Basquet username or email"
              className="z-20"
              placeholder="Search people, or type an email"
              value={to}
              onChangeText={(t) => (setTo(t), setPicked(null))}
              onFocus={() => (setTypingTo(true), setTimeout(() => scroll.current?.scrollTo({ y: toY.current })))}
              onBlur={() => setTypingTo(false)}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              error={errorOn("to")}
              hint="Leave it empty to get a link. Anyone who has the link can claim it."
              overlay={!suggesting ? null : <PeopleSuggest query={to} onPick={(p) => (setTo(`@${p.handle}`), setPicked(p.handle))} />}
            />
            <TextField placeholder="Message (optional)" value={message} onChangeText={setMessage} error={errorOn("message")} />
          </View>
        </Section>
      </View>
      {/* The floating list adds no height, so leave room to scroll it clear of the swipe bar. */}
      {suggesting ? <View className="h-64" /> : null}
    </Screen>
  );
}
