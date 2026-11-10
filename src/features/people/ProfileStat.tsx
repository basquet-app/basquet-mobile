import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

export type ProfileStatData = { label: string; value: string; tone?: "up" };

export function ProfileStat({ label, value, tone }: ProfileStatData) {
  return (
    <View accessibilityLabel={`${label} ${value}`} className="flex-1 items-center gap-0.5">
      <Text className={cn("text-title font-semibold tabular-nums", tone === "up" && "text-up")}>{value}</Text>
      <Text className="text-caption text-ink-2">{label}</Text>
    </View>
  );
}
