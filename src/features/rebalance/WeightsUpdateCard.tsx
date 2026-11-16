import { Pressable, View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { pct } from "@/lib/drift";
import type { HeldPosition } from "@/types/rebalance";

type WeightsUpdateCardProps = { update: NonNullable<HeldPosition["update"]>; onAccept: () => void; onKeep: () => void; className?: string };

const day = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

// The maker changed the weights: what moved, their note, and the holder's choice. Nothing trades until they accept.
export function WeightsUpdateCard({ update, onAccept, onKeep, className = "mx-4" }: WeightsUpdateCardProps) {
  const tickers = [...new Set([...update.weights.map((w) => w.ticker), ...update.previous.map((w) => w.ticker)])];
  const was = (t: string) => update.previous.find((w) => w.ticker === t)?.weightBps ?? 0;
  const now = (t: string) => update.weights.find((w) => w.ticker === t)?.weightBps ?? 0;
  return (
    <Glass radius="lg" className={cn("gap-4 p-5", className)}>
      <View className="gap-1">
        <Text className="text-caption font-semibold tracking-label text-lime uppercase">Weights updated {day(update.createdAt)}</Text>
        <Text className="text-ink-2">{update.note ?? "The maker changed this basket’s weights. Yours keeps its current mix until you rebalance."}</Text>
      </View>
      <View className="gap-1.5">
        {tickers.map((t) => (
          <View key={t} className="flex-row justify-between gap-3">
            <Text className="text-small font-semibold">{t}</Text>
            <Text className={now(t) === was(t) ? "text-small text-ink-3" : "text-small"}>
              {pct(was(t))} → {pct(now(t))}
            </Text>
          </View>
        ))}
      </View>
      <View className="flex-row flex-wrap items-center gap-4">
        <Button icon="swap" onPress={onAccept}>Rebalance to new weights</Button>
        <Pressable onPress={onKeep} hitSlop={8}>
          <Text className="text-control font-medium text-ink-2">Keep my current mix</Text>
        </Pressable>
      </View>
    </Glass>
  );
}
