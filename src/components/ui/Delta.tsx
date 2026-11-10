import { cn } from "@/lib/cn";
import { direction, formatPct } from "@/lib/format";
import { Text } from "./Text";

const SIZES = { sm: "text-small", md: "text-body", lg: "text-section", xl: "text-display" };
const ARROWS = { up: "↑", down: "↓", flat: "–" };
const COLORS = { up: "text-up", down: "text-down", flat: "text-ink-2" };

type DeltaProps = {
  value: number;
  period?: string;
  size?: keyof typeof SIZES;
  className?: string;
};

export function Delta({ value, period, size = "md", className }: DeltaProps) {
  const dir = direction(value);
  return (
    <Text className={cn("font-semibold", SIZES[size], COLORS[dir], className)}>
      {ARROWS[dir]} {formatPct(value)}
      {period ? <Text className={cn("font-medium text-ink-2", SIZES[size])}>{`  ${period}`}</Text> : null}
    </Text>
  );
}
