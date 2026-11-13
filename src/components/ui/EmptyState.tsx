import { View } from "react-native";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { Glyph } from "./Glyph";
import { Text } from "./Text";

const SIZES = {
  page: { box: "items-center gap-2 px-8 pt-24", chip: "mb-3 size-20", glyph: 36, title: "text-title" },
  section: { box: "items-center gap-2 px-8 pb-8 pt-6", chip: "mb-2 size-16", glyph: 30, title: "text-section" },
};

type EmptyStateProps = {
  icon: IconName;
  title: string;
  line: string;
  action?: { label: string; onPress: () => void };
  /** page fills an empty screen, section sits under tabs, card is a slim glass card inside a section that has neighbours. */
  size?: keyof typeof SIZES | "card";
  className?: string;
};

// What a list says when it has nothing to show: what will appear here, and the one useful next step.
export function EmptyState({ icon, title, line, action, size = "section", className }: EmptyStateProps) {
  const button = action ? (
    <Button size="sm" variant="tertiary" className={size === "card" ? "self-start" : "mt-3"} onPress={action.onPress}>
      {action.label}
    </Button>
  ) : null;
  if (size === "card")
    return (
      <View className={cn("mx-4 flex-row items-start gap-3 rounded-lg border border-glass-line bg-glass p-4", className)}>
        <View className="size-11 items-center justify-center rounded-full bg-glass-2">
          <Glyph icon={icon} size={22} className="text-lime" />
        </View>
        <View className="min-w-0 flex-1 gap-1">
          <Text className="text-control font-semibold">{title}</Text>
          <Text className={cn("text-small text-ink-2", action && "mb-2")}>{line}</Text>
          {button}
        </View>
      </View>
    );
  const s = SIZES[size];
  return (
    <View className={cn(s.box, className)}>
      <View className={cn("items-center justify-center rounded-full bg-glass-2", s.chip)}>
        <Glyph icon={icon} size={s.glyph} className="text-lime" />
      </View>
      <Text className={cn("text-center font-semibold", s.title)}>{title}</Text>
      <Text className="text-center text-control text-ink-2">{line}</Text>
      {button}
    </View>
  );
}
