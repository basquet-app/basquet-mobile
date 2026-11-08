import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Logo } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useNotifications } from "@/services/notifications";
import { getCurrentUser } from "@/services/session";
import { AppBar } from "./AppBar";

type MainAppBarProps = {
  /** Page name in place of the logo; Home leaves it out. */
  title?: string;
  /** A mark before a smaller title, e.g. Ask's sparkle (Figma Ask header). */
  mark?: ReactNode;
  action?: ReactNode;
};

// Tab page header (Figma): large page name (or the logo on Home), then search, notifications and the avatar for the Menu.
export function MainAppBar({ title, mark, action }: MainAppBarProps) {
  const router = useRouter();
  const unread = useNotifications().unreadCount;
  return (
    <AppBar
      left={
        mark ? (
          <View className="flex-row items-center gap-2.5">
            {mark}
            <Text className="text-title font-semibold">{title}</Text>
          </View>
        ) : title ? (
          <Text className="text-page font-semibold">{title}</Text>
        ) : (
          <Logo />
        )
      }
      right={
        <View className="flex-row items-center gap-2">
          {action}
          <Button variant="tertiary" size="sm" icon="search" label="Search baskets and stocks" onPress={() => router.push("/search")} />
          <View>
            <Button variant="tertiary" size="sm" icon="bell" label={`Notifications, ${unread} unread`} onPress={() => router.push("/notifications")} />
            {unread ? (
              <View pointerEvents="none" className="absolute -top-0.5 -right-0.5 h-4.5 min-w-4.5 items-center justify-center rounded-full bg-lime px-1">
                <Text className="text-tiny font-bold text-on-lime">{unread}</Text>
              </View>
            ) : null}
          </View>
          <Pressable accessibilityLabel="Menu" onPress={() => router.push("/menu")}>
            <Avatar name={getCurrentUser().name} size="md" />
          </Pressable>
        </View>
      }
    />
  );
}
