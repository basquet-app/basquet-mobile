import { View } from "react-native";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { formatUsd } from "@/lib/format";
import { StatusPill, type StatusTone } from "./StatusPill";

type DetailHeroProps = { icon: IconName; line: string; amount: number; tone: StatusTone; status: string };

// What happened, how much, and where it stands.
export function DetailHero({ icon, line, amount, tone, status }: DetailHeroProps) {
  return (
    <View className="items-center gap-2.5 pb-2 pt-3">
      <IconChip icon={icon} size="lg" />
      <Text className="text-center text-body font-medium text-ink-2">{line}</Text>
      <Text className="text-display-xl font-semibold tabular-nums">{formatUsd(amount)}</Text>
      <StatusPill tone={tone} label={status} />
    </View>
  );
}
