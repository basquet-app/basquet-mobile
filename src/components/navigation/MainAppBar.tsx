import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Logo } from "@/components/brand/Logo";
import { LogoMark } from "@/components/brand/LogoMark";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { getCurrentUser } from "@/services/session";
import { AppBar } from "./AppBar";

type MainAppBarProps = {
  /** Page name in place of the logo; Home leaves it out. */
  title?: string;
  /** A mark before a smaller title, e.g. Ask's sparkle (Figma Ask header). */
  mark?: ReactNode;
  action?: ReactNode;
};

// Tab page header (Figma): large page name (or the logo on Home), then search and the avatar for the Menu. Notifications live in the Menu, since the app sends push notifications.
export function MainAppBar({ title, mark, action }: MainAppBarProps) {
  const router = useRouter();
  return (
    <AppBar
      left={
        mark ? (
          <View className="flex-row items-center gap-2.5">
            {mark}
            <Text className="text-title font-semibold">{title}</Text>
          </View>
        ) : title ? (
          <View className="flex-row items-center gap-2.5">
            <LogoMark size={30} />
            <Text className="text-page font-semibold">{title}</Text>
          </View>
        ) : (
          <Logo />
        )
      }
      right={
        <View className="flex-row items-center gap-2">
          {action}
          <Button variant="tertiary" size="sm" icon="search" label="Search baskets and stocks" onPress={() => router.push("/search")} />
          <Pressable accessibilityLabel="Menu" onPress={() => router.push("/menu")}>
            <Avatar name={getCurrentUser().name} size="md" />
          </Pressable>
        </View>
      }
    />
  );
}
