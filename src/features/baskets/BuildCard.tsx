import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";

// The lead card on Baskets: a solid white invite to build your own basket.
export function BuildCard() {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        tap();
        router.push("/build");
      }}
      className="gap-4 rounded-lg bg-paper p-5 active:opacity-90"
    >
      <View className="size-12 items-center justify-center rounded-full bg-on-paper">
        <Icon name="plus" size={22} strokeWidth={2} className="text-lime" />
      </View>
      <View className="gap-1">
        <Text className="text-title font-semibold text-on-paper">Build your own basket</Text>
        <Text className="text-control text-on-paper opacity-70">Pick up to 10 stocks, set the weights, and share it.</Text>
      </View>
      <View className="flex-row items-center gap-1.5 self-start rounded-full bg-on-paper px-4 py-2">
        <Text className="text-control font-semibold text-lime">Start building</Text>
        <Icon name="chevron-right" size={16} strokeWidth={2} className="text-lime" />
      </View>
    </Pressable>
  );
}
