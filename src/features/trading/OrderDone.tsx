import { useEffect, useState } from "react";
import { useRouter, type Href } from "expo-router";
import { View } from "react-native";
import type { OrderDto } from "@/api/types";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { ShareCard } from "@/components/market/ShareCard";
import { Button } from "@/components/ui/Button";
import { CheckDraw } from "@/components/motion/CheckDraw";
import { CountUp } from "@/components/motion/CountUp";
import { Rise } from "@/components/motion/Reveal";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { AppBar } from "@/components/navigation/AppBar";
import { OrderLegs } from "@/features/activity/OrderLegs";
import { CardShareButtons } from "@/features/share/CardShareButtons";
import { useCardShare } from "@/features/share/useCardShare";
import { basketUrl, postUrl } from "@/lib/share";
import { enablePush } from "@/services/devices";
import { useShareTrade } from "@/services/social";
import type { Basket } from "@/types/basket";

type OrderDoneProps = { side: "Buy" | "Sell"; basket: Basket; ticker?: string; amount: number; repeats?: string; order?: OrderDto; onClose: () => void };

// Figma Bought screen: big check, what happened, the share card (as it shows on X), an optional note (a web addition), Done / Share (the card as a picture with its link, through the share sheet, where X is too).
export function OrderDone({ side, basket, ticker, amount, repeats, order, onClose }: OrderDoneProps) {
  const orderId = order?.id;
  const router = useRouter();
  const filled = (order?.legs ?? []).filter((l) => l.shares && l.price);
  const [note, setNote] = useState("");
  // Set once Share has posted the trade, so closing doesn't post it a second time.
  const [posted, setPosted] = useState<string | null>(null);
  const shareTrade = useShareTrade();
  const sold = side === "Sell";
  // Right after a first buy is when updates matter (recurring buys, gifts, big moves), so that's when we ask; it never re-prompts.
  useEffect(() => {
    enablePush().catch((error) => console.info("Push: couldn't turn on", error));
  }, []);
  // The trade is already on the feed (posted when it filled). Sharing links its page, which unfurls as the "@you bought …" card;
  // the X text is your note or a plain line, but only your note ever goes on the feed post. If that fails the basket link goes out.
  const line = note.trim() || `${sold ? "Sold" : "Just bought"} ${basket.name} on Basquet`;
  const link = async () => {
    if (!orderId) return basketUrl(basket.id);
    const id = posted ?? (await shareTrade({ basketId: basket.id, action: sold ? "Sold" : "Bought", body: note.trim(), orderId }).then((p) => p.id).catch(() => null));
    if (!id) return basketUrl(basket.id);
    setPosted(id);
    return postUrl(id);
  };
  const { cardRef, shareToX, copyImage } = useCardShare();
  const close = () => {
    // A note typed (even after sharing) fills in this trade's feed post; the backend finds it by the order.
    if (note.trim() && orderId) shareTrade({ basketId: basket.id, action: sold ? "Sold" : "Bought", body: note.trim(), orderId }).catch(() => undefined);
    onClose();
  };
  return (
    <Screen
      backdrop
      header={
        <AppBar
          right={
            <Button variant="ghost" size="sm" onPress={close}>
              Done
            </Button>
          }
        />
      }
      footer={
        <Dock>
          <CardShareButtons onCopy={copyImage} onX={() => shareToX(line, link())} />
        </Dock>
      }
    >
      <View className="items-center gap-3 px-6 pt-3">
        <CheckDraw />
        <Rise step={1} className="items-center gap-1">
          {/* The amount counts up once: what you spent or got back, never a gain. */}
          <CountUp value={amount} format={formatUsd} className="text-amount font-semibold tabular-nums" />
          <Text className="text-center text-heading font-semibold">{sold ? `Sold from ${ticker ?? basket.name}` : `You own ${basket.name}`}</Text>
          <Text className="text-center text-lead text-ink-2">
            {sold ? "The cash is back in your balance." : `Spread across ${basket.allocation.length} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`}
          </Text>
        </Rise>
      </View>
      <View className="gap-5 px-4">
        {/* What actually filled, stock by stock, so the result is the order and not the basket's history. */}
        {filled.length ? (
          <Rise step={2} className="gap-2.5">
            <OrderLegs title={sold ? "What you sold" : "What you got"} legs={filled} />
            <Button variant="ghost" onPress={() => router.push(`/activity/${encodeURIComponent(`order:${orderId}`)}` as Href)}>
              View order details
            </Button>
          </Rise>
        ) : null}
        {sold ? null : (
          <Rise step={3}>
            <View ref={cardRef} collapsable={false}>
              <ShareCard basket={basket} />
            </View>
          </Rise>
        )}
        <TextField
          label="Add a note (optional)"
          placeholder={sold ? "Why did you sell?" : "Why did you buy?"}
          hint="Shows on Feed and the basket page."
          value={note}
          onChangeText={setNote}
          maxLength={280}
        />
      </View>
    </Screen>
  );
}
