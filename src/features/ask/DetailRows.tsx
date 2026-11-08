import { View } from "react-native";
import { Text } from "@/components/ui/Text";

// Label / value pairs for order summaries.
export function DetailRows({ rows }: { rows: [string, string][] }) {
  return (
    <View className="gap-2">
      {rows.map(([label, value]) => (
        <View key={label} className="flex-row justify-between">
          <Text className="text-control text-ink-2">{label}</Text>
          <Text className="text-control font-semibold">{value}</Text>
        </View>
      ))}
    </View>
  );
}
