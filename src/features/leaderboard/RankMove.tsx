import { Text } from "@/components/ui/Text";

// ▲2 / ▼1 under the rank: places moved since last week.
export function RankMove({ change = 0 }: { change?: number }) {
  if (!change) return <Text className="text-tiny text-ink-3">–</Text>;
  return <Text className={change > 0 ? "text-tiny font-semibold text-up" : "text-tiny font-semibold text-down"}>{change > 0 ? `▲${change}` : `▼${-change}`}</Text>;
}
