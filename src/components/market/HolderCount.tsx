import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

type HolderCountProps = {
  count: number;
  /** Quiet text shown before the count, separated by a dot, e.g. "past 1Y". */
  lead?: string;
  className?: string;
};

// Nothing to count at zero, where "0 holders" only looks empty; the lead still shows on its own.
export function HolderCount({ count, lead, className }: HolderCountProps) {
  if (count === 0) return lead ? <Text numberOfLines={1} className={cn("shrink text-small text-ink-2", className)}>{lead}</Text> : null;
  return (
    <View accessibilityLabel={`${lead ? `${lead}, ` : ""}${count} holders`} className={cn("flex-row items-center gap-1.5", className)}>
      {lead ? <Text numberOfLines={1} className="shrink text-small text-ink-2">{`${lead} ·`}</Text> : null}
      <Icon name="users" size={14} className="text-ink-2" />
      <Text className="text-small text-ink-2">{count.toLocaleString("en-US")}</Text>
    </View>
  );
}
