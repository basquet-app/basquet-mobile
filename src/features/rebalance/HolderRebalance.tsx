import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { pct, SHOW_DRIFT_BPS } from "@/lib/drift";
import { useHeldPosition } from "@/services/rebalance";
import { WeightsUpdateCard } from "./WeightsUpdateCard";

// "Keep my current mix" holds for this app session, so the same update doesn't keep asking.
const kept = new Set<string>();

// For holders on the basket screen: a waiting weights update first, else how far the basket has drifted, with Rebalance.
export function HolderRebalance({ basketId, basketName }: { basketId: string; basketName: string }) {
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
      <View className="mx-4 flex-row items-center justify-between gap-3 rounded-lg bg-glass-2 px-4 py-3">
        <Text className="shrink text-control">
          Your {basketName} is <Text className="text-control font-semibold">{pct(drift)} off target</Text>
        </Text>
        <Button size="sm" variant="secondary" icon="swap" onPress={() => open()}>
          Rebalance
        </Button>
      </View>
    );
  if (position.driftBps === null) return null;
  return (
    <View className="mx-4 flex-row items-center gap-2">
      <Icon name="check" size={14} className="text-ink-2" />
      <Text className="text-small text-ink-2">Your {basketName} is on target</Text>
    </View>
  );
}
