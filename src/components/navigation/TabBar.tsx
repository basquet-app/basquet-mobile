import { Pressable, View } from "react-native";
import { GlassSurface } from "@/components/ui/GlassSurface";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Icon } from "@/components/ui/Icon";
import { TABS } from "@/constants/nav";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { useIsGuest } from "@/features/auth/guest";
import { useNotifications } from "@/services/notifications";

// Floating Liquid Glass pill of round glass icon buttons, the active one solid lime.
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const unread = useNotifications().unreadCount;
  const guest = useIsGuest();
  return (
    <View pointerEvents="box-none" className="absolute inset-x-0 bottom-safe-or-4 items-center">
      <View className="flex-row gap-1.5 rounded-full p-2">
        <GlassSurface />
          {state.routes.map((route, i) => {
            const tab = TABS[route.name];
            const active = state.index === i;
            if (!tab || (guest && tab.signedIn)) return null;
            return (
              <Pressable
                key={route.key}
                accessibilityRole="tab"
                accessibilityLabel={route.name === "notifications" && unread ? `${tab.label}, ${unread} unread` : tab.label}
                accessibilityState={{ selected: active }}
                onPress={() => {
                  tap();
                  if (!active) navigateToTab(route.key);
                }}
                className={cn("size-12 items-center justify-center rounded-full active:scale-97", active && "bg-lime")}
              >
                {active ? null : <GlassSurface variant="clear" shape="circle" />}
                <Icon name={tab.icon} size={22} className={active ? "text-on-lime" : "text-ink-2"} />
                {route.name === "notifications" && unread && !active ? (
                  <View pointerEvents="none" className="absolute -top-0.5 -right-0.5 h-4.5 min-w-4.5 items-center justify-center rounded-full bg-lime px-1">
                    <Text className="text-tiny font-bold text-on-lime">{unread}</Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
      </View>
    </View>
  );
}
