import { useState } from "react";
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
import { useGoBack } from "@/hooks/useGoBack";
import { newIdempotencyKey } from "@/api/client";
import { pairsAgainst } from "@/lib/drift";
import { useBasket } from "@/services/catalog";
import { usePlaceOrder } from "@/services/orders";
import { useHeldPosition } from "@/services/rebalance";

// Rebalance one basket: now against target before anything trades; with mode=update it moves to the maker's new weights.
function RebalanceScreen() {
  const { id, mode } = useLocalSearchParams<{ id: string; mode?: string }>();
  const basket = useBasket(id);
  const position = useHeldPosition(id);
  const placeOrder = usePlaceOrder();
  const goBack = useGoBack();
  const [key] = useState(newIdempotencyKey);
  const [state, setState] = useState<"ready" | "busy" | "done" | "failed">("ready");
  const [reason, setReason] = useState<string>();
  if (!basket || !position) return null;
  const update = mode === "update" && position.update ? position.update : null;
  const rows = update ? pairsAgainst(position.weights, update.weights) : position.weights;

  async function confirm() {
    setState("busy");
    try {
      const order = await placeOrder({ kind: "rebalance", basketId: id, targetVersion: update ? position!.latestVersion : undefined }, key);
      if (order.status === "failed") return (setReason(order.failureReason ?? undefined), setState("failed"));
      setState("done");
    } catch (e) {
      setReason(e instanceof Error ? e.message : undefined);
      setState("failed");
    }
  }

  if (state === "done") return <StatusView kind="ok" icon="swap" title={`${basket.name} is back on target`} description="Your portfolio shows the new mix." actions={<Button size="lg" onPress={goBack}>Done</Button>} />;
  if (state === "failed") return <StatusView kind="err" icon="alert" title="Couldn’t rebalance" description={reason ?? `${basket.name} wasn’t changed.`} actions={<Button size="lg" onPress={() => setState("ready")}>Try again</Button>} />;
  return (
    <Screen
      header={<AppBar left={<BackButton />} title={update ? "New weights" : "Rebalance"} />}
      footer={
        <Dock>
          <SwipeButton loading={state === "busy"} onConfirm={confirm} label={`Swipe to rebalance ${basket.name}`} />
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <Text className="text-ink-2">Sells and buys back inside this basket to match the target. No network fees. Prices can move a little while it runs.</Text>
        <WeightBars rows={rows} />
      </View>
    </Screen>
  );
}

export default guestGated(RebalanceScreen);
