import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";

// A carousel card's big figure for how many people hold a basket: the people icon, then the count.
export function HoldersHeadline({ count }: { count: number }) {
  return (
    <View accessibilityLabel={`${count} holders`} className="flex-row items-center gap-2">
      <Icon name="users" size={22} className="text-ink-2" />
      <Text className="text-title font-semibold">{count.toLocaleString("en-US")}</Text>
    </View>
  );
}
