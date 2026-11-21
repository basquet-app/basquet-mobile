import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type GlassRowProps = {
  title: string;
  detail?: string;
  /** An icon name for the round glass chip, or any node (logos, avatar). */
  icon?: IconName | ReactNode;
  /** Right side; a chevron shows when the row opens something and nothing else is given. */
  end?: ReactNode;
  href?: Href;
  onPress?: () => void;
  danger?: boolean;
  /** Colours the second line, e.g. amber for something still processing. */
  detailClassName?: string;
};

// The Figma list-row: round glass icon, title and line, then a control or chevron.
export function GlassRow({ title, detail, icon, end, href, onPress, danger, detailClassName }: GlassRowProps) {
  const router = useRouter();
  const press = href || onPress;
  return (
    <Pressable
      disabled={!press}
      onPress={() => {
        tap();
        if (href) router.push(href);
        onPress?.();
      }}
      className="min-h-15 flex-row items-center gap-3 px-4 py-2.5 active:bg-glass-2"
    >
      {icon ? (
        typeof icon === "string" ? (
          <View className={cn("size-10 items-center justify-center rounded-full border border-glass-line", danger ? "bg-down-soft" : "bg-glass-2")}>
            <Icon name={icon as IconName} size={20} className={danger ? "text-down" : "text-ink"} />
          </View>
        ) : (
          icon
        )
      ) : null}
      <View className="min-w-0 flex-1">
        <Text numberOfLines={1} className={cn("text-lead font-semibold", danger && "text-down")}>
          {title}
        </Text>
        {detail ? (
          <Text numberOfLines={2} className={cn("text-small text-ink-2", detailClassName)}>
            {detail}
          </Text>
        ) : null}
      </View>
      {end ?? (press ? <Icon name="chevron-right" size={18} className="text-ink-3" /> : null)}
    </Pressable>
  );
}
