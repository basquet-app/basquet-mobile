import { View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { Glyph } from "@/components/ui/Glyph";
import { Text } from "@/components/ui/Text";

type NotificationsEmptyProps = { unreadOnly: boolean; onShowAll: () => void };

// Empty Notifications: a soft bell, a line that fits the filter, and the one useful next step.
export function NotificationsEmpty({ unreadOnly, onShowAll }: NotificationsEmptyProps) {
  const router = useRouter();
  return (
    <View className="items-center gap-2 px-8 pt-24">
      <View className="mb-3 size-20 items-center justify-center rounded-full bg-glass-2">
        <Glyph icon="bell" size={36} className="text-lime" />
      </View>
      <Text className="text-title font-semibold">{unreadOnly ? "Nothing new" : "No notifications yet"}</Text>
      <Text className="text-center text-ink-2">
        {unreadOnly ? "You’ve read everything. Gifts, buys and price moves land here first." : "Gifts, buys and big price moves will show up here."}
      </Text>
      <Button
        size="sm"
        variant="tertiary"
        className="mt-4"
        onPress={unreadOnly ? onShowAll : () => router.push("/settings/notifications")}
      >
        {unreadOnly ? "Show all" : "Notification settings"}
      </Button>
    </View>
  );
}
