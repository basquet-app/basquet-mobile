import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";

// A quiet glass row inviting you to build your own basket; it sits under the basket of the week without competing with it.
export function BuildCard() {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        tap();
        router.push("/build");
      }}
      className="flex-row items-center gap-3 rounded-lg border border-glass-line bg-glass px-4 py-3.5 active:bg-glass-2"
    >
      <View className="size-9 items-center justify-center rounded-full bg-glass-2">
        <Icon name="plus" size={18} strokeWidth={2} className="text-lime" />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-control font-semibold">Build your own basket</Text>
        <Text className="text-small text-ink-2">Pick stocks and set the weights</Text>
      </View>
      <Icon name="chevron-right" size={18} className="text-ink-3" />
    </Pressable>
  );
}
