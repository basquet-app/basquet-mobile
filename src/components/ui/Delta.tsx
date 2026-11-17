import { cn } from "@/lib/cn";
import { direction, formatPct } from "@/lib/format";
import { Text } from "./Text";

const SIZES = { sm: "text-small", md: "text-body", lg: "text-section", xl: "text-display" };
const COLORS = { up: "text-up", down: "text-down", flat: "text-ink-2" };

type DeltaProps = {
  value: number;
  period?: string;
  size?: keyof typeof SIZES;
  className?: string;
  /** Stay on one line, shrinking a little when space is tight (next to the chart's range buttons). */
  oneLine?: boolean;
};

export function Delta({ value, period, size = "md", className, oneLine }: DeltaProps) {
  const dir = direction(Number(value.toFixed(2)));
  const fit = oneLine ? { numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.75 } : {};
  return (
    <Text className={cn("font-semibold", SIZES[size], COLORS[dir], className)} {...fit}>
      {formatPct(value)}
      {period ? <Text className={cn("font-medium text-ink-2", SIZES[size])}>{`  ${period}`}</Text> : null}
    </Text>
  );
}
