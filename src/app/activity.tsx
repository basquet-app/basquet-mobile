import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { getPortfolio } from "@/services/portfolio";

// Everything that moved your money, opened from the Menu.
export default function ActivityScreen() {
  return (
    <Screen header={<AppBar left={<BackButton />} title="Activity" />} bottom="none" className="gap-0">
      {getPortfolio().activity.map((item) => (
        <View key={item.id} className="flex-row items-center gap-3 px-4 py-3">
          <IconChip icon={item.icon} />
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="font-semibold">
              {item.title}
            </Text>
            <Text numberOfLines={1} className="text-small text-ink-2">
              {item.detail}
            </Text>
          </View>
        </View>
      ))}
    </Screen>
  );
}
