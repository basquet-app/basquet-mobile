import { View } from "react-native";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import type { TagTone } from "@/types/basket";
import { Icon } from "./Icon";
import { Text } from "./Text";

const TONES: Record<TagTone, [string, string]> = {
  neutral: ["border border-glass-line bg-glass-2", "text-ink-2"],
  accent: ["bg-lime", "text-on-lime"],
  up: ["bg-up-soft", "text-up"],
  down: ["bg-down-soft", "text-down"],
  warn: ["border border-amber/40 bg-amber-soft", "text-amber"],
};

export function Tag({ children, tone = "neutral", icon }: { children: string; tone?: TagTone; icon?: IconName }) {
  return (
    <View className={cn("h-6.5 flex-row items-center gap-1 self-start rounded-full px-2.5", TONES[tone][0])}>
      {icon ? <Icon name={icon} size={14} className={TONES[tone][1]} /> : null}
      <Text className={cn("text-caption font-semibold", TONES[tone][1])}>{children}</Text>
    </View>
  );
}
