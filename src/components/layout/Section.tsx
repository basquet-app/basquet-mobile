import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

type SectionProps = {
  title?: string;
  /** Small mark right after the title, e.g. the Live dot. */
  badge?: ReactNode;
  /** Text link at the right of the title, e.g. "See all". */
  action?: { label: string; onPress: () => void; icon?: IconName };
  /** Quiet count or status at the right when there is no action, e.g. "13 stocks". */
  meta?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ title, badge, action, meta, children, className }: SectionProps) {
  return (
    <View className={cn("gap-3", className)}>
      {title ? (
        <View className="flex-row items-baseline justify-between gap-3 px-4">
          <View className="flex-row items-center gap-3">
            {/* Room after the last letter: iOS clips the final glyph of tightly spaced titles otherwise. */}
            <Text className="pr-1.5 text-title font-semibold">{title}</Text>
            {badge}
          </View>
          {action ? (
            action.icon ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={action.label}
                onPress={action.onPress}
                hitSlop={6}
                className="-my-1.5 size-8 items-center justify-center self-center rounded-full border border-glass-line bg-glass-2 active:bg-glass-3"
              >
                <Icon name={action.icon} size={16} className="text-lime" />
              </Pressable>
            ) : (
              <Pressable onPress={action.onPress} hitSlop={10}>
                <Text className="text-control font-medium text-ink-2">{action.label}</Text>
              </Pressable>
            )
          ) : meta ? (
            <Text className="text-control text-ink-2">{meta}</Text>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}
