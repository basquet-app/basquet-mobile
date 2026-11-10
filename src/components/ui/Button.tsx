import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";
import type { IconName } from "@/constants/icons";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { impact } from "@/lib/haptics";
import { GlassSurface } from "./GlassSurface";
import { Icon } from "./Icon";
import { Text } from "./Text";

// Same variants and sizes as the web button-styles.ts.
const VARIANTS = {
  primary: { box: "bg-lime active:bg-lime-pressed", text: "text-on-lime" },
  secondary: { box: "bg-paper active:opacity-80", text: "text-on-paper" },
  // Liquid Glass on iOS 26 (GlassSurface draws the fill), the design-system glass elsewhere.
  tertiary: { box: "active:opacity-80", text: "text-ink" },
  ghost: { box: "bg-transparent active:bg-glass-3", text: "text-ink" },
  // Quiet red text button, e.g. Delete account.
  ghostDanger: { box: "bg-transparent active:bg-glass-3", text: "text-down" },
  danger: { box: "bg-down active:opacity-80", text: "text-on-lime" },
  contrast: { box: "bg-on-lime active:opacity-80", text: "text-lime" },
  // Lime-tinted pill for a light secondary action beside a headline figure, e.g. Rebalance.
  soft: { box: "bg-up-soft active:opacity-70", text: "text-lime" },
};

const SIZES = {
  sm: { box: "h-9 px-4", square: "w-9 px-0", text: "text-small", icon: 16 },
  md: { box: "h-12 px-5", square: "w-12 px-0", text: "text-body", icon: 20 },
  lg: { box: "h-14 px-6", square: "w-14 px-0", text: "text-lead", icon: 20 },
};

type ButtonProps = {
  children?: string;
  onPress?: () => void;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  icon?: IconName;
  /** Custom leading mark, e.g. the Apple or X logo. */
  leading?: ReactNode;
  /** Required for icon-only buttons. */
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};

export function Button({ children, onPress, variant = "primary", size = "md", icon, leading, label, disabled, loading, className }: ButtonProps) {
  const off = disabled || loading;
  // Disabled primary turns neutral grey instead of a faded lime, like the web.
  const v = off && variant === "primary" ? { box: "bg-glass-2", text: "text-ink-3" } : VARIANTS[variant];
  const s = SIZES[size];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ?? children}
      disabled={off}
      onPress={() => {
        impact();
        onPress?.();
      }}
      className={cn("flex-row items-center justify-center rounded-full active:scale-97", v.box, s.box, !children && s.square, off && variant !== "primary" && "opacity-45", className)}
    >
      {variant === "tertiary" ? <GlassSurface variant="clear" shape={children ? "capsule" : "circle"} /> : null}
      {loading ? (
        <ActivityIndicator color={COLORS.ink2} />
      ) : (
        <View className="flex-row items-center gap-2">
          {leading}
          {icon ? <Icon name={icon} size={s.icon} className={v.text} /> : null}
          {children ? <Text className={cn("font-semibold", s.text, v.text)}>{children}</Text> : null}
        </View>
      )}
    </Pressable>
  );
}
