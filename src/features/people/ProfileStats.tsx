import { Fragment } from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

export type ProfileStat = { label: string; value: string; tone?: "up" };

export function ProfileStats({ stats }: { stats: ProfileStat[] }) {
  return (
    <View className="flex-row border-t border-glass-line pt-4">
      {stats.map((s, i) => (
        <Fragment key={s.label}>
          {i > 0 ? <View className="w-px bg-line" /> : null}
          <View accessibilityLabel={`${s.label} ${s.value}`} className="flex-1 items-center gap-0.5">
            <Text className={cn("text-section font-semibold tabular-nums", s.tone === "up" && "text-up")}>{s.value}</Text>
            <Text className="text-caption text-ink-2">{s.label}</Text>
          </View>
        </Fragment>
      ))}
    </View>
  );
}
