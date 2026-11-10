import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

type SectionProps = {
  title?: string;
  /** Text link at the right of the title, e.g. "See all". */
  action?: { label: string; onPress: () => void };
  /** Quiet count or status at the right when there is no action, e.g. "13 stocks". */
  meta?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ title, action, meta, children, className }: SectionProps) {
  return (
    <View className={cn("gap-3", className)}>
      {title ? (
        <View className="flex-row items-baseline justify-between gap-3 px-4">
          <Text className="text-title font-semibold">{title}</Text>
          {action ? (
            <Pressable onPress={action.onPress} hitSlop={10}>
              <Text className="text-control font-medium text-ink-2">{action.label}</Text>
            </Pressable>
          ) : meta ? (
            <Text className="text-control text-ink-2">{meta}</Text>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}
