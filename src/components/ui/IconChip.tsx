import { View } from "react-native";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Tinted round icon used by activity, notifications and settings rows.
export function IconChip({ icon, size = "md" }: { icon: IconName; size?: "sm" | "md" }) {
  const [bg, fg] = ICON_TONES[icon] ?? NEUTRAL_TONE;
  return (
    <View className={cn("items-center justify-center rounded-full", size === "sm" ? "size-8" : "size-10", bg)}>
      <Icon name={icon} size={size === "sm" ? 16 : 19} className={fg} strokeWidth={1.75} />
    </View>
  );
}
