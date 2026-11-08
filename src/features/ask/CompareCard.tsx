import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { getBasketsByIds } from "@/services/catalog";

// Two baskets side by side: return, how hard they swing, and how many people hold them.
export function CompareCard({ ids }: { ids: [string, string] }) {
  return (
    <View className="flex-row gap-2">
      {getBasketsByIds(ids).map((b) => (
        <View key={b.id} className="flex-1 gap-2 rounded-md bg-surface-2 p-3">
          <Spheres items={b.allocation.slice(0, 3)} size={24} />
          <Text numberOfLines={1} className="text-control font-semibold">
            {b.name}
          </Text>
          <Delta value={b.returnPct} size="sm" period="1Y" />
          <Text className="text-small text-ink-2">
            {b.swing ?? "Medium"} swings · {b.holders.toLocaleString("en-US")} holders
          </Text>
        </View>
      ))}
    </View>
  );
}
