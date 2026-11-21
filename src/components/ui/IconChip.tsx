import { View } from "react-native";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Glyph } from "./Glyph";

// Tinted round chip with the web's duotone glyph, used by activity and notifications rows.
const SIZES = { sm: { box: "size-8", glyph: 18 }, md: { box: "size-10", glyph: 22 }, lg: { box: "size-14", glyph: 30 } };

export function IconChip({ icon, size = "md" }: { icon: IconName; size?: keyof typeof SIZES }) {
  const [bg, fg] = ICON_TONES[icon] ?? NEUTRAL_TONE;
  return (
    <View className={cn("items-center justify-center rounded-full", SIZES[size].box, bg)}>
      <Glyph icon={icon} size={SIZES[size].glyph} className={fg} />
    </View>
  );
}
