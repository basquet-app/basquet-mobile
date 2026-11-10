import { View } from "react-native";
import { Text } from "@/components/ui/Text";

export function ProfileStat({ label, value }: { label: string; value: string }) {
  return (
    <View accessibilityLabel={`${label} ${value}`} className="flex-1 items-center py-2.5">
      <Text className="text-lead font-semibold tabular-nums">{value}</Text>
      <Text className="text-caption text-ink-2">{label}</Text>
    </View>
  );
}
