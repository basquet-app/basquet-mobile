import { useState } from "react";
import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { ShareCard } from "@/components/market/ShareCard";
import { AppBar } from "@/components/navigation/AppBar";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { shareTrade } from "@/services/my-posts";
import { getCurrentUser } from "@/services/session";
import type { Basket } from "@/types/basket";

type OrderDoneProps = { side: "Buy" | "Sell"; basket: Basket; amount: number; repeats?: string; onClose: () => void };

// Figma Bought screen: big check, what happened, the lime share card, an optional note (a web addition), Share to X / Done.
export function OrderDone({ side, basket, amount, repeats, onClose }: OrderDoneProps) {
  const [note, setNote] = useState("");
  const sold = side === "Sell";
  const close = () => {
    shareTrade({ basketId: basket.id, action: sold ? "Sold" : "Bought", body: note.trim() });
    onClose();
  };
  return (
    <Screen
      backdrop
      header={<AppBar right={<Button variant="tertiary" icon="x" label="Close" onPress={close} className="size-11" />} />}
      footer={
        <Dock>
          <Button size="lg" leading={<BrandIcon name="x" size={16} className="text-on-lime" />}>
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
        <Text className="text-center text-heading font-semibold">{sold ? `Sold ${formatUsd(amount)} of ${basket.name}` : `You own ${basket.name}`}</Text>
        <Text className="text-center text-lead text-ink-2">
          {sold ? "The cash is back in your balance." : `${formatUsd(amount)} bought across ${basket.allocation.length} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`}
        </Text>
      </View>
      <View className="gap-5 px-4">
        {sold ? null : <ShareCard basket={basket} handle={getCurrentUser().handle} />}
        <TextField
          label={sold ? "Say why you sold" : "Say why you bought"}
          placeholder="Optional · shows on Feed"
          value={note}
          onChangeText={setNote}
          maxLength={280}
        />
      </View>
    </Screen>
  );
}
