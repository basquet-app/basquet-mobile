import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";

export function AskMark() {
  return (
    <View className="size-8 items-center justify-center rounded-full bg-lime">
      <Icon name="sparkle" size={16} className="text-on-lime" />
    </View>
  );
}
