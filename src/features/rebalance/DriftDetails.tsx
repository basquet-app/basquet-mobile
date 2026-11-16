import { View } from "react-native";
import { Button } from "@/components/ui/Button";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { pct } from "@/lib/drift";
import { formatUsd } from "@/lib/format";
import type { PreviewTrade } from "@/lib/rebalance-preview";
import type { WeightPair } from "@/types/rebalance";
import { WeightBars } from "./WeightBars";

type DriftDetailsProps = { basketName: string; driftBps: number; rows: WeightPair[]; trades: PreviewTrade[]; onReview: () => void; onClose: () => void };

// The stock furthest from its target, for a sentence that says what actually moved.
const furthest = (rows: WeightPair[]) => rows.reduce((a, b) => (Math.abs(b.actualBps - b.targetBps) > Math.abs(a.actualBps - a.targetBps) ? b : a));

// Inside the Rebalance needed sheet: what drifted in plain words, each stock now against target with its trade, and the choice.
export function DriftDetails({ basketName, driftBps, rows, trades, onReview, onClose }: DriftDetailsProps) {
  const top = furthest(rows);
  const moving = trades.filter((t) => t.side === "sell").reduce((sum, t) => sum + t.amount, 0);
  return (
    <View className="gap-6">
      <View className="gap-3">
        <View className="flex-row items-center gap-3">
          <IconChip icon="swap" />
          <Text className="text-caption font-semibold tracking-label text-amber uppercase">Rebalance needed</Text>
        </View>
        <Text className="text-status font-semibold">{`${basketName} drifted ${pct(driftBps)}`}</Text>
        <Text className="text-body text-ink-2">{`Prices moved, so ${top.ticker} is ${pct(top.actualBps)} of your basket instead of ${pct(top.targetBps)}. A rebalance trades it back to the weights.`}</Text>
      </View>
      <View className="gap-4 rounded-md bg-surface-3 p-4">
        <WeightBars rows={rows} trades={trades} />
        <View className="h-px bg-line" />
        <Text className="text-small text-ink-2">{`About ${formatUsd(moving)} moves between stocks. You’ll see the exact trades before anything happens.`}</Text>
      </View>
      <View className="gap-2.5">
        <Button size="lg" icon="swap" onPress={onReview}>
          Review rebalance
        </Button>
        <Button size="lg" variant="ghost" onPress={onClose}>
          Not now
        </Button>
      </View>
    </View>
  );
}
