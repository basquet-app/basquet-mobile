import { View } from "react-native";
import { Text } from "@/components/ui/Text";

type Stat = { label: string; value: number };

export function ProfileStats({ stats }: { stats: Stat[] }) {
  return (
    <View className="flex-row">
      {stats.map((s) => (
        <View key={s.label} accessibilityLabel={`${s.value} ${s.label}`} className="flex-1 items-center gap-0.5">
          <Text className="text-section font-semibold tabular-nums">{s.value.toLocaleString("en-US")}</Text>
          <Text className="text-caption text-ink-2">{s.label}</Text>
        </View>
      ))}
    </View>
  );
}
