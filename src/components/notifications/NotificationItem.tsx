import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { AppNotification } from "@/types/notification";

// The web NotificationItem: tinted icon, title (bold while unread), body, time and a lime unread dot.
export function NotificationItem({ notification, onOpen }: { notification: AppNotification; onOpen: () => void }) {
  const router = useRouter();
  const { icon, title, body, time, href, unread } = notification;
  return (
    <Pressable
      onPress={() => {
        tap();
        onOpen();
        router.push(href as Href);
      }}
      className="flex-row items-start gap-3 rounded-md px-3 py-3 active:bg-glass-2"
    >
      <IconChip icon={icon} />
      <View className="min-w-0 flex-1">
        <Text className={cn("text-control", unread ? "font-semibold" : "font-medium text-ink-2")}>{title}</Text>
        <Text className="text-small text-ink-2">{body}</Text>
      </View>
      <View className="items-end gap-1.5 pt-0.5">
        <Text className="text-caption text-ink-3">{time}</Text>
        {unread ? <View accessibilityLabel="Unread" className="size-2 rounded-full bg-lime" /> : null}
      </View>
    </Pressable>
  );
}
