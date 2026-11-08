import { useState } from "react";
import { View } from "react-native";
import { SheetBody } from "@/components/dialogs/SheetBody";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Kicker } from "@/components/ui/Kicker";
import { Text } from "@/components/ui/Text";
import { GIFT_AMOUNTS } from "@/constants/gifts";
import { formatUsdShort } from "@/lib/format";
import { simulateRequest } from "@/lib/simulate";
import type { Basket } from "@/types/basket";
import { GiftBasketRow } from "./GiftBasketRow";

export type SentSummary = { to: string; amount: number; basketName: string };

type GiftFormProps = { baskets: Basket[]; initialBasketId?: string; initialTo?: string; onSent: (summary: SentSummary) => void };

// The web gift modal body: pick a basket and amount, say who it's for, send.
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
    <SheetBody className="items-stretch gap-5">
      <View>
        <Kicker>Gift</Kicker>
        <Text className="mt-1.5 text-title font-semibold">Send a basket</Text>
      </View>
      <View className="-mx-2">
        {baskets.map((b) => (
          <GiftBasketRow key={b.id} basket={b} selected={b.id === basket.id} onSelect={() => setBasketId(b.id)} />
        ))}
      </View>
      <View className="flex-row flex-wrap gap-2">
        {GIFT_AMOUNTS.map((v) => (
          <Chip key={v} selected={v === amount} onPress={() => setAmount(v)}>
            {`$${v}`}
          </Chip>
        ))}
      </View>
      <TextField label="To" placeholder="Email or @handle" value={to} onChangeText={setTo} autoCapitalize="none" hint="New to Basquet? The gift invites them." />
      <TextField label="Message" placeholder="Optional" value={message} onChangeText={setMessage} />
      <View className="flex-row items-center justify-between gap-3">
        <Text className="shrink text-small text-ink-2">
          Paid from your balance · <Text className="text-small font-semibold">No fees</Text>
        </Text>
        <Button icon="gift" disabled={to.trim().length < 3} loading={sending} onPress={send}>
          {`Send ${formatUsdShort(amount)}`}
        </Button>
      </View>
    </SheetBody>
  );
}
