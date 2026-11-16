import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { pct, SHOW_DRIFT_BPS } from "@/lib/drift";
import { rebalancePreview } from "@/lib/rebalance-preview";
import { useHeldPosition } from "@/services/rebalance";
import { WeightBars } from "./WeightBars";
import { WeightsUpdateCard } from "./WeightsUpdateCard";

// "Keep my current mix" holds for this app session, so the same update doesn't keep asking.
const kept = new Set<string>();

// For holders on the basket screen: a waiting weights update first, else how far the basket has drifted, with Rebalance.
export function HolderRebalance({ basketId }: { basketId: string }) {
  const position = useHeldPosition(basketId);
  const router = useRouter();
  const allowed = useTradeGuard();
  const [, redraw] = useState(0);
  if (!position) return null;
  const key = `${basketId}:${position.latestVersion}`;
  const open = (mode?: "update") => allowed() && router.push({ pathname: "/rebalance/[id]", params: mode ? { id: basketId, mode } : { id: basketId } });
  const drift = position.driftBps ?? 0;

  if (position.update && !kept.has(key))
    return <WeightsUpdateCard update={position.update} onAccept={() => open("update")} onKeep={() => (kept.add(key), redraw((n) => n + 1))} />;
  if (drift >= SHOW_DRIFT_BPS)
    return (
      // A warning, not a note: the mix has moved, and here is what putting it back would trade, stock by stock.
      <View className="mx-4 gap-4 rounded-lg border border-amber/30 bg-amber-soft p-4">
        <View className="flex-row items-center gap-3">
          <IconChip icon="swap" size="sm" />
          <View className="min-w-0 flex-1">
            <Text className="text-control font-semibold">{`${pct(drift)} off target`}</Text>
            <Text className="text-small text-ink-2">{"Prices moved, so the mix drifted."}</Text>
          </View>
        </View>
        <WeightBars rows={position.weights} trades={rebalancePreview(position.weights, Number(position.value))} />
        <Button variant="secondary" icon="swap" onPress={() => open()}>
          Review rebalance
        </Button>
      </View>
    );
  // On target is the normal state, so it shows nothing.
  return null;
}
