import type { ReactNode } from "react";
import { View } from "react-native";
import { LogoMark } from "@/components/brand/LogoMark";
import { Text } from "@/components/ui/Text";

type AppBarProps = {
  left?: ReactNode;
  title?: string;
  right?: ReactNode;
};

// Inner-page top bar: back on the left, the small Basquet mark with the page name in the middle.
export function AppBar({ left, title, right }: AppBarProps) {
  return (
    <View className="flex-row items-center justify-between gap-3 px-4 pt-safe pb-3">
      <View className="min-h-12 flex-row items-center">{left ?? <View className="size-11" />}</View>
      {title != null ? (
        <View className="min-w-0 flex-1 flex-row items-center justify-center gap-2">
          <LogoMark size={20} />
          <Text numberOfLines={1} className="shrink text-section font-semibold">
            {title}
          </Text>
        </View>
      ) : null}
      {right ?? <View className="size-11" />}
    </View>
  );
}
