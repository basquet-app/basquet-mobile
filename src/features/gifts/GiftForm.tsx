import { useState } from "react";
import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { GlassList } from "@/components/layout/GlassList";
import { Screen } from "@/components/layout/Screen";
import { GiftCard } from "@/components/market/GiftCard";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Text } from "@/components/ui/Text";
import { GIFT_AMOUNTS } from "@/constants/gifts";
import { formatUsdShort } from "@/lib/format";
import { simulateRequest } from "@/lib/simulate";
import { getCurrentUser } from "@/services/session";
import type { Basket } from "@/types/basket";
import { GiftBasketRow } from "./GiftBasketRow";

export type SentSummary = { to: string; amount: number; basketName: string };

type GiftFormProps = { baskets: Basket[]; initialBasketId?: string; initialTo?: string; onSent: (summary: SentSummary) => void };

// Figma Send a gift: a live preview card, then the basket (a web addition), amount, who it's for and a note; Send is docked.
export function GiftForm({ baskets, initialBasketId, initialTo = "", onSent }: GiftFormProps) {
  const [basketId, setBasketId] = useState(initialBasketId);
  const [amount, setAmount] = useState(25);
  const [to, setTo] = useState(initialTo);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const basket = baskets.find((b) => b.id === basketId) ?? baskets[0];

  async function send() {
    setSending(true);
    await simulateRequest();
    onSent({ to: to.trim(), amount, basketName: basket.name });
  }

  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Send a gift" />}
      footer={
        <Dock>
          <Button size="lg" icon="gift" disabled={to.trim().length < 3} loading={sending} onPress={send}>
            {`Send ${formatUsdShort(amount)} gift`}
          </Button>
        </Dock>
      }
    >
      <View className="gap-4 px-4">
        <GiftCard eyebrow="Preview" from={getCurrentUser().handle} to={to.trim() || undefined} amount={amount} basketName={basket.name} message={message.trim() || undefined} />
        <GlassList>
          {baskets.map((b) => (
            <GiftBasketRow key={b.id} basket={b} selected={b.id === basket.id} onSelect={() => setBasketId(b.id)} />
          ))}
        </GlassList>
        <View className="gap-2">
          <Text className="text-small font-medium text-ink-2">Amount</Text>
          <View className="flex-row flex-wrap gap-2">
            {GIFT_AMOUNTS.map((v) => (
              <Chip key={v} selected={v === amount} onPress={() => setAmount(v)}>
                {`$${v}`}
              </Chip>
            ))}
          </View>
        </View>
        <TextField label="To" placeholder="@handle or email" value={to} onChangeText={setTo} autoCapitalize="none" hint="Email or X handle. New to Basquet? The gift invites them." />
        <TextField label="Message" placeholder="Optional" value={message} onChangeText={setMessage} />
      </View>
    </Screen>
  );
}
