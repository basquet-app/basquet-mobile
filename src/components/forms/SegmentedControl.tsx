import { Pressable, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

export type SegmentOption = string | { value: string; label: string; tone?: "down"; icon?: IconName };

type SegmentedControlProps = {
  options: readonly SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  /** Full-width track (pills); otherwise a loose inline row, as for time ranges. */
  block?: boolean;
  /** White instead of lime for the selected option. */
  neutral?: boolean;
  /** Show only each option's icon; the label stays for screen readers. */
  iconOnly?: boolean;
  className?: string;
};

// The web SegmentedControl: lime selection by default, white when neutral, red for a "down" option.
export function SegmentedControl({ options, value, onChange, block, neutral, iconOnly, className }: SegmentedControlProps) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o, tone: undefined, icon: undefined } : o));
  return (
    <View className={cn(block ? "flex-row gap-1 rounded-full border border-glass-line bg-glass-2 p-1" : "flex-row flex-wrap gap-0.5", className)}>
      {opts.map((o) => {
        const on = o.value === value;
        const fill = o.tone === "down" ? "bg-down" : neutral ? "bg-paper" : "bg-lime";
        const onText = o.tone === "down" ? "text-on-lime" : neutral ? "text-on-paper" : "text-on-lime";
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityLabel={o.label}
            accessibilityState={{ checked: on }}
            onPress={() => {
              if (!on) tap();
              onChange(o.value);
            }}
            className={cn("h-9 items-center justify-center rounded-full px-3.5 active:scale-97", block && !iconOnly && "flex-1", iconOnly && "w-10 px-0", on && fill)}
          >
            {o.icon && iconOnly ? (
              <Icon name={o.icon} size={16} className={on ? onText : "text-ink-2"} />
            ) : (
              <Text className={cn("text-small", on ? cn("font-semibold", onText) : "font-medium text-ink-2")}>{o.label}</Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
