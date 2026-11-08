import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type ListRowProps = {
  title: string;
  detail?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  onPress?: () => void;
  chevron?: boolean;
  danger?: boolean;
  className?: string;
};

export function ListRow({ title, detail, leading, trailing, onPress, chevron = Boolean(onPress), danger, className }: ListRowProps) {
  return (
    <Pressable
      disabled={!onPress}
      onPress={() => {
        tap();
        onPress?.();
      }}
      className={cn("min-h-14 flex-row items-center gap-3 px-4 py-3", onPress && "active:bg-glass", className)}
    >
      {leading}
      <View className="min-w-0 flex-1 gap-0.5">
        <Text numberOfLines={1} className={cn("text-body font-semibold", danger && "text-down")}>
          {title}
        </Text>
        {detail ? (
          <Text numberOfLines={1} className="text-small text-ink-2">
            {detail}
          </Text>
        ) : null}
      </View>
      {trailing}
      {chevron ? <Icon name="chevron-right" size={18} className="text-ink-3" /> : null}
    </Pressable>
  );
}
