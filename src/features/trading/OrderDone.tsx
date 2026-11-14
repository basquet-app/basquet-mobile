import { useEffect, useState } from "react";
import * as Linking from "expo-linking";
import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { ShareCard } from "@/components/market/ShareCard";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { basketUrl, xIntentUrl } from "@/lib/share";
import { enablePush } from "@/services/devices";
import { useCurrentUser } from "@/services/session";
import { useShareTrade } from "@/services/social";
import type { Basket } from "@/types/basket";

type OrderDoneProps = { side: "Buy" | "Sell"; basket: Basket; ticker?: string; amount: number; repeats?: string; orderId?: string; onClose: () => void };

// Figma Bought screen: big check, what happened, the lime share card, an optional note (a web addition), Share to X / Done.
export function OrderDone({ side, basket, ticker, amount, repeats, orderId, onClose }: OrderDoneProps) {
  const [note, setNote] = useState("");
  const shareTrade = useShareTrade();
  const me = useCurrentUser();
  const sold = side === "Sell";
  // Right after a first buy is when updates matter (recurring buys, gifts, big moves), so that's when we ask; it never re-prompts.
  useEffect(() => {
    enablePush().catch((error) => console.info("Push: couldn't turn on", error));
  }, []);
  // Your note, if you wrote one, is the post; otherwise a plain line about the trade.
  const shareToX = () => Linking.openURL(xIntentUrl(note.trim() || `${sold ? "Sold" : "Just bought"} ${basket.name} on Basquet`, basketUrl(basket.id)));
  const close = () => {
    // Only a written note becomes a post; the backend ties it to this filled order.
    if (note.trim() && orderId) shareTrade({ basketId: basket.id, action: sold ? "Sold" : "Bought", body: note.trim(), orderId }).catch(() => undefined);
    onClose();
  };
  return (
    <Screen
      backdrop
      header={<AppBar right={<Button variant="tertiary" icon="x" label="Close" onPress={close} className="size-11" />} />}
      footer={
        <Dock>
          <Button size="lg" leading={<BrandIcon name="x" size={16} className="text-on-lime" />} onPress={shareToX}>
            Share to X
          </Button>
          <Button size="lg" variant="ghost" onPress={close}>
            Done
          </Button>
        </Dock>
      }
    >
      <View className="items-center gap-3 px-6 pt-3">
        <View className="size-18 items-center justify-center rounded-full bg-lime">
          <Icon name="check" size={32} strokeWidth={2} className="text-on-lime" />
        </View>
        <Text className="text-center text-heading font-semibold">{sold ? `Sold ${formatUsd(amount)} of ${ticker ?? basket.name}` : `You own ${basket.name}`}</Text>
        <Text className="text-center text-lead text-ink-2">
          {sold ? "The cash is back in your balance." : `Your ${formatUsd(amount)} is spread across ${basket.allocation.length} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`}
        </Text>
      </View>
      <View className="gap-5 px-4">
        {sold ? null : <ShareCard basket={basket} handle={me.handle} />}
        <TextField
          label="Add a note"
          placeholder={sold ? "Why did you sell?" : "Why did you buy?"}
          hint="Optional. Shows on Feed and the basket page."
          value={note}
          onChangeText={setNote}
          maxLength={280}
        />
      </View>
    </Screen>
  );
}
