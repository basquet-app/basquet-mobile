import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";

// The lead card on Baskets: one white row inviting you to build your own basket.
export function BuildCard() {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        tap();
        router.push("/build");
      }}
      className="flex-row items-center gap-3 rounded-lg bg-paper p-4 active:opacity-90"
    >
      <View className="size-10 items-center justify-center rounded-full bg-on-paper">
        <Icon name="plus" size={20} strokeWidth={2} className="text-lime" />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-lead font-semibold text-on-paper">Build your own basket</Text>
        <Text className="text-small text-on-paper opacity-60">Pick stocks and set the weights</Text>
      </View>
      <Icon name="chevron-right" size={18} className="text-on-paper" />
    </Pressable>
  );
}
