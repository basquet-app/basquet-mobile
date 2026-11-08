import type { ReactNode } from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/Text";

type AppBarProps = {
  left?: ReactNode;
  title?: string;
  right?: ReactNode;
};

// The web phone top bar, pinned above the scrolling content.
export function AppBar({ left, title, right }: AppBarProps) {
  return (
    <View className="flex-row items-center justify-between gap-3 bg-canvas px-4 pt-safe pb-3">
      <View className="min-h-12 flex-row items-center">{left ?? <View className="size-11" />}</View>
      {title != null ? (
        <Text numberOfLines={1} className="min-w-0 flex-1 text-center text-lead font-semibold">
          {title}
        </Text>
      ) : null}
      {right ?? <View className="size-11" />}
    </View>
  );
}
