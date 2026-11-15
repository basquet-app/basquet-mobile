import { useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { StatusView } from "@/components/dialogs/StatusView";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { Text } from "@/components/ui/Text";
import { guestGated } from "@/features/auth/guest";
import { WeightBars } from "@/features/rebalance/WeightBars";
import { WeightBarsSkeleton } from "@/features/rebalance/WeightBarsSkeleton";
import { Skeleton } from "@/components/ui/Skeleton";
import { useGoBack } from "@/hooks/useGoBack";
import { newIdempotencyKey } from "@/api/client";
import { errorCode } from "@/api/optional";
import { useDialog } from "@/components/dialogs/dialog-context";
import { TradePreview } from "@/features/rebalance/TradePreview";
import { pairsAgainst } from "@/lib/drift";
import { formatUsd } from "@/lib/format";
import { describeTrades, rebalancePreview } from "@/lib/rebalance-preview";
import { useBasket } from "@/services/catalog";
import { usePlaceOrder } from "@/services/orders";
import { useHeldPosition, useHeldPositionPending } from "@/services/rebalance";

// Rebalance one basket: now against target before anything trades; with mode=update it moves to the maker's new weights.
function RebalanceScreen() {
  const { id, mode } = useLocalSearchParams<{ id: string; mode?: string }>();
  const basket = useBasket(id);
  const position = useHeldPosition(id);
  const pending = useHeldPositionPending(id);
  const placeOrder = usePlaceOrder();
  const goBack = useGoBack();
  const [key] = useState(newIdempotencyKey);
  const dialog = useDialog();
  const client = useQueryClient();
  const [state, setState] = useState<"ready" | "busy" | "failed">("ready");
  const [reason, setReason] = useState<string>();
  // Still loading shows the placeholders; a basket you don't hold shows nothing, as before.
  if (!basket || pending) return <RebalanceLayout title={mode === "update" ? "New weights" : "Rebalance"} dock={<Skeleton className="h-14 rounded-full" />} bars={<WeightBarsSkeleton />} />;
  if (!position) return null;
  const update = mode === "update" && position.update ? position.update : null;
  const rows = update ? pairsAgainst(position.weights, update.weights) : position.weights;
  const trades = rebalancePreview(rows, Number(position.value));
  // Back to the basket, with a success dialog over it saying what traded.
  const finish = (traded: boolean) => {
    goBack();
    const what = describeTrades(trades, formatUsd, true);
    dialog({
      success: true,
      title: `${basket!.name} is back on target`,
      message: traded && what ? `We ${what}. Your portfolio shows the new mix.` : "It was already close enough, so nothing traded.",
      buttons: [{ text: "Done" }],
    });
  };

  async function confirm() {
    setState("busy");
    try {
      const order = await placeOrder({ kind: "rebalance", basketId: id, targetVersion: update ? position!.latestVersion : undefined }, key);
      if (order.status === "failed") return (setReason(order.failureReason ?? undefined), setState("failed"));
      finish(true);
    } catch (e) {
      // Nothing to trade is good news, not an error.
      // The drift shown here was older than the backend's prices: refresh it, and say nothing needed to trade.
      if (errorCode(e) === "on_target") return (client.invalidateQueries({ queryKey: ["position"] }), finish(false));
      setReason(e instanceof Error ? e.message : undefined);
      setState("failed");
    }
  }

  if (state === "failed") return <StatusView kind="err" icon="alert" title="Couldn’t rebalance" description={reason ?? `${basket.name} wasn’t changed.`} actions={<Button size="lg" onPress={() => setState("ready")}>Try again</Button>} />;
  return (
    <RebalanceLayout
      title={update ? "New weights" : "Rebalance"}
      dock={<SwipeButton loading={state === "busy"} onConfirm={confirm} label={`Swipe to rebalance ${basket.name}`} />}
      bars={
        <>
          <WeightBars rows={rows} />
          <TradePreview trades={trades} />
        </>
      }
    />
  );
}

// Shared by the loaded screen and its skeleton, so the placeholders sit exactly where the bars and swipe will.
function RebalanceLayout({ title, dock, bars }: { title: string; dock: ReactNode; bars: ReactNode }) {
  return (
    <Screen header={<AppBar left={<BackButton />} title={title} />} footer={<Dock>{dock}</Dock>}>
      <View className="gap-5 px-4">
        <Text className="text-ink-2">Sells only what is above target and buys what is below, so just the difference trades.</Text>
        {bars}
      </View>
    </Screen>
  );
}

export default guestGated(RebalanceScreen);
