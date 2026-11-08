import { cn } from "@/lib/cn";
import { splitMoney } from "@/lib/format";
import { Text } from "./Text";

const SIZES = { amount: "text-amount", "display-xl": "text-display-xl", display: "text-display", page: "text-page", heading: "text-heading", title: "text-title", lead: "text-lead" };

// Big balance with the cents dimmed.
export function Money({ value, size = "amount", className }: { value: number; size?: keyof typeof SIZES; className?: string }) {
  const { whole, cents } = splitMoney(value);
  return (
    <Text className={cn("font-semibold", SIZES[size], className)}>
      {whole}
      <Text className={cn("font-semibold text-ink-3", SIZES[size])}>.{cents}</Text>
    </Text>
  );
}
