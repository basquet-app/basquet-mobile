import { View } from "react-native";
import { Button } from "@/components/ui/Button";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import type { PreviewTrade } from "@/lib/rebalance-preview";
import type { WeightPair } from "@/types/rebalance";
import { WeightBars } from "./WeightBars";

type Action = { label: string; onPress: () => void };
type RebalanceDetailsProps = { title: string; body: string; rows: WeightPair[]; trades: PreviewTrade[]; primary: Action; secondary: Action };

// Inside the Rebalance needed sheet, for drift and for new weights alike: what changed in plain words, each stock now against
// target with its trade, how much moves, and the choice.
export function RebalanceDetails({ title, body, rows, trades, primary, secondary }: RebalanceDetailsProps) {
  const moving = trades.filter((t) => t.side === "sell").reduce((sum, t) => sum + t.amount, 0);
  return (
    <View className="gap-6">
      <View className="gap-3">
        <View className="flex-row items-center gap-3">
          <IconChip icon="swap" />
          <Text className="text-caption font-semibold tracking-label text-amber uppercase">Rebalance needed</Text>
        </View>
        <Text className="text-status font-semibold">{title}</Text>
        <Text className="text-body text-ink-2">{body}</Text>
      </View>
      <View className="gap-4 rounded-md bg-surface-3 p-4">
        <WeightBars rows={rows} trades={trades} />
        <View className="h-px bg-line" />
        <Text className="text-small text-ink-2">
          {trades.length ? `About ${formatUsd(moving)} moves between stocks. You’ll see the exact trades before anything happens.` : "Your holding is small, so nothing needs to trade. Your basket just follows the new weights from here."}
        </Text>
      </View>
      <View className="gap-2.5">
        <Button size="lg" icon="swap" onPress={primary.onPress}>
          {primary.label}
        </Button>
        <Button size="lg" variant="ghost" onPress={secondary.onPress}>
          {secondary.label}
        </Button>
      </View>
    </View>
  );
}
