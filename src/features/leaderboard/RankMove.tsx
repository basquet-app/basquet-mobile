import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

// Places gained or lost since last week: ▲2 green, ▼2 red, a dash when unchanged.
export function RankMove({ change = 0 }: { change?: number }) {
  return (
    <Text className={cn("text-micro font-bold", change > 0 ? "text-up" : change < 0 ? "text-down" : "text-ink-3")}>
      {change > 0 ? `▲${change}` : change < 0 ? `▼${-change}` : "–"}
    </Text>
  );
}
