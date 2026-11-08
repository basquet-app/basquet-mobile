import { Pressable, View } from "react-native";
import { StyledBlur } from "@/components/ui/StyledBlur";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Icon } from "@/components/ui/Icon";
import { TABS } from "@/constants/nav";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

// The web MobileTabBar: a floating glass pill of round icon buttons, the active one lime.
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  return (
    <View pointerEvents="box-none" className="absolute inset-x-0 bottom-safe-or-4 items-center">
      <View className="overflow-hidden rounded-full border border-glass-line">
        <StyledBlur intensity={40} tint="dark" className="flex-row gap-1.5 bg-glass-strong p-2">
          {state.routes.map((route, i) => {
            const tab = TABS[route.name];
            const active = state.index === i;
            if (!tab) return null;
            return (
              <Pressable
                key={route.key}
                accessibilityRole="tab"
                accessibilityLabel={tab.label}
                accessibilityState={{ selected: active }}
                onPress={() => {
                  tap();
                  if (!active) navigateToTab(route.key);
                }}
                className={cn("size-12 items-center justify-center rounded-full active:scale-97", active ? "bg-lime" : "border border-glass-line bg-glass-2")}
              >
                <Icon name={tab.icon} size={22} className={active ? "text-on-lime" : "text-ink-2"} />
              </Pressable>
            );
          })}
        </StyledBlur>
      </View>
    </View>
  );
}
