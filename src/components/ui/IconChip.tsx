import { View } from "react-native";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Glyph } from "./Glyph";

// Tinted round chip with the web's duotone glyph, used by activity and notifications rows.
export function IconChip({ icon, size = "md" }: { icon: IconName; size?: "sm" | "md" }) {
  const [bg, fg] = ICON_TONES[icon] ?? NEUTRAL_TONE;
  return (
    <View className={cn("items-center justify-center rounded-full", size === "sm" ? "size-8" : "size-10", bg)}>
      <Glyph icon={icon} size={size === "sm" ? 18 : 22} className={fg} />
    </View>
  );
}
