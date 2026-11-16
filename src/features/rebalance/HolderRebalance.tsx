import { useState } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { BottomSheet } from "@/components/dialogs/BottomSheet";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { pct, SHOW_DRIFT_BPS } from "@/lib/drift";
import { rebalancePreview } from "@/lib/rebalance-preview";
import { useHeldPosition } from "@/services/rebalance";
import { WeightBars } from "./WeightBars";
import { WeightsUpdateCard } from "./WeightsUpdateCard";

// "Keep my current mix" holds for this app session, so the same update doesn't keep asking.
const kept = new Set<string>();

// For holders, a "Rebalance needed" tag beside the basket's name when the maker changed the weights or prices pushed the mix off
// target; tapping it opens a sheet with what moved and what a rebalance would trade.
export function HolderRebalance({ basketId, basketName }: { basketId: string; basketName: string }) {
  const position = useHeldPosition(basketId);
  const router = useRouter();
  const allowed = useTradeGuard();
  const [open, setOpen] = useState(false);
  const [, redraw] = useState(0);
  if (!position) return null;
  const key = `${basketId}:${position.latestVersion}`;
  const review = (mode?: "update") => {
    setOpen(false);
    if (allowed()) router.push({ pathname: "/rebalance/[id]", params: mode ? { id: basketId, mode } : { id: basketId } });
  };
  const drift = position.driftBps ?? 0;
  const update = position.update && !kept.has(key) ? position.update : null;
  const trades = rebalancePreview(position.weights, Number(position.value));
  // On target, with no update waiting, is the normal state, so it shows nothing. So is drift on a holding too small for any
  // swap to clear the $1 minimum: a rebalance would trade nothing, so asking for one would never go away.
  if (!update && (drift < SHOW_DRIFT_BPS || !trades.length)) return null;

  return (
    <>
      <Pressable onPress={() => setOpen(true)} hitSlop={8} accessibilityRole="button" accessibilityLabel={`Rebalance needed: ${update ? "the maker changed the weights" : `${pct(drift)} off target`}`}>
        <Tag tone="warn" icon="swap">
          Rebalance needed
        </Tag>
      </Pressable>
      <BottomSheet visible={open} onClose={() => setOpen(false)} label="Rebalance details">
        {update ? (
          <WeightsUpdateCard update={update} onAccept={() => review("update")} onKeep={() => (kept.add(key), setOpen(false), redraw((n) => n + 1))} className="" />
        ) : (
          <View className="gap-5">
            <View className="gap-1">
              <Text className="text-status font-semibold">{`${basketName} is ${pct(drift)} off target`}</Text>
              <Text className="text-ink-2">Prices moved, so your mix drifted from the basket’s weights. Rebalancing sells what’s over and buys what’s under.</Text>
            </View>
            <WeightBars rows={position.weights} trades={trades} />
            <View className="gap-2.5">
              <Button size="lg" icon="swap" onPress={() => review()}>
                Review rebalance
              </Button>
              <Button size="lg" variant="ghost" onPress={() => setOpen(false)}>
                Not now
              </Button>
            </View>
          </View>
        )}
      </BottomSheet>
    </>
  );
}
