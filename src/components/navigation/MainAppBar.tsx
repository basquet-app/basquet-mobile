import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Logo } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useCurrentUser } from "@/services/session";
import { AppBar } from "./AppBar";

type MainAppBarProps = {
  /** Page name in place of the logo; Home leaves it out. */
  title?: string;
  /** A mark before a smaller title, e.g. Ask's sparkle (Figma Ask header). */
  mark?: ReactNode;
  action?: ReactNode;
};

// Tab page header (Figma): large page name (or the logo on Home), then Ask, search and the avatar for the Menu.
export function MainAppBar({ title, mark, action }: MainAppBarProps) {
  const me = useCurrentUser();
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
          <Text className="text-heading font-semibold">{title}</Text>
        ) : (
          <Logo />
        )
      }
      right={
        <View className="flex-row items-center gap-2">
          {action}
          <Button size="sm" icon="sparkle" label="Ask" onPress={() => router.push("/ask")} />
          <Button variant="tertiary" size="sm" icon="search" label="Search baskets and stocks" onPress={() => router.push("/search")} />
          <Pressable accessibilityLabel="Menu" onPress={() => router.push("/menu")}>
            <Avatar name={me.name} src={me.avatar} size="md" />
          </Pressable>
        </View>
      }
    />
  );
}
