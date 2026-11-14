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
import { Pop, Rise } from "@/components/motion/Reveal";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { basketUrl, postUrl, xIntentUrl } from "@/lib/share";
import { enablePush } from "@/services/devices";
import { useShareTrade } from "@/services/social";
import type { Basket } from "@/types/basket";

type OrderDoneProps = { side: "Buy" | "Sell"; basket: Basket; ticker?: string; amount: number; repeats?: string; orderId?: string; onClose: () => void };

// Figma Bought screen: big check, what happened, the share card (as it shows on X), an optional note (a web addition), Share to X / Done.
export function OrderDone({ side, basket, ticker, amount, repeats, orderId, onClose }: OrderDoneProps) {
  const [note, setNote] = useState("");
  // Set once Share to X has posted the trade, so closing doesn't post it a second time.
  const [posted, setPosted] = useState<string | null>(null);
  const shareTrade = useShareTrade();
  const sold = side === "Sell";
  // Right after a first buy is when updates matter (recurring buys, gifts, big moves), so that's when we ask; it never re-prompts.
  useEffect(() => {
    enablePush().catch((error) => console.info("Push: couldn't turn on", error));
  }, []);
  // Sharing posts the trade first (your note, or a plain line) and links its own page, which unfurls as the "@you bought …" card.
  // If posting fails the basket's link goes out instead, so sharing never dead-ends.
  const line = note.trim() || `${sold ? "Sold" : "Just bought"} ${basket.name} on Basquet`;
  const shareToX = async () => {
    let link = basketUrl(basket.id);
    if (orderId) {
      const id = posted ?? (await shareTrade({ basketId: basket.id, action: sold ? "Sold" : "Bought", body: line, orderId }).then((p) => p.id).catch(() => null));
      if (id) (setPosted(id), (link = postUrl(id)));
    }
    Linking.openURL(xIntentUrl(line, link));
  };
  const close = () => {
    // Only a written note becomes a post; the backend ties it to this filled order.
    if (!posted && note.trim() && orderId) shareTrade({ basketId: basket.id, action: sold ? "Sold" : "Bought", body: note.trim(), orderId }).catch(() => undefined);
    onClose();
  };
  return (
    <Screen
      backdrop
      header={<AppBar />}
      footer={
        <Dock>
          {/* Side by side so the dock stays one row tall; Done closes, so there's no × up top. */}
          <View className="flex-row gap-2.5">
            <Button size="lg" variant="tertiary" onPress={close} className="flex-1">
              Done
            </Button>
            <Button size="lg" leading={<BrandIcon name="x" size={16} className="text-on-lime" />} onPress={shareToX} className="flex-1">
              Share to X
            </Button>
          </View>
        </Dock>
      }
    >
      <View className="items-center gap-3 px-6 pt-3">
        <Pop>
          <View className="size-18 items-center justify-center rounded-full bg-lime">
            <Icon name="check" size={32} strokeWidth={2} className="text-on-lime" />
          </View>
        </Pop>
        <Rise step={1} className="items-center gap-3">
        <Text className="text-center text-heading font-semibold">{sold ? `Sold ${formatUsd(amount)} of ${ticker ?? basket.name}` : `You own ${basket.name}`}</Text>
        <Text className="text-center text-lead text-ink-2">
          {sold ? "The cash is back in your balance." : `Your ${formatUsd(amount)} is spread across ${basket.allocation.length} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`}
        </Text>
        </Rise>
      </View>
      <View className="gap-5 px-4">
        {sold ? null : (
          <Rise step={2}>
            <ShareCard basket={basket} />
          </Rise>
        )}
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
