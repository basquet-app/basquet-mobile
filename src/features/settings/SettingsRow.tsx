import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Glyph } from "@/components/ui/Glyph";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type SettingsRowProps = {
  icon: IconName;
  title: string;
  detail?: string;
  end?: ReactNode;
  href?: Href;
  onPress?: () => void;
  danger?: boolean;
};

// A settings row in a glass list: tinted duotone icon like the web, title and detail, an optional control, and a chevron when it opens a page.
export function SettingsRow({ icon, title, detail, end, href, onPress, danger }: SettingsRowProps) {
  const router = useRouter();
  const [bg, fg] = danger ? ["bg-down-soft", "text-down"] : (ICON_TONES[icon] ?? NEUTRAL_TONE);
  const press = href || onPress;
  return (
    <Pressable
      disabled={!press}
      onPress={() => {
        tap();
        if (href) router.push(href);
        onPress?.();
      }}
      className="min-h-15 flex-row items-center gap-3 px-4 py-3 active:bg-glass-2"
    >
      <View className={cn("size-10 items-center justify-center rounded-full", bg)}>
        <Glyph icon={icon} className={fg} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className={cn("text-control font-semibold", danger && "text-down")}>{title}</Text>
        {detail ? <Text className="text-small text-ink-2">{detail}</Text> : null}
      </View>
      {end}
      {href ? <Icon name="chevron-right" size={18} className="text-ink-3" /> : null}
    </Pressable>
  );
}
