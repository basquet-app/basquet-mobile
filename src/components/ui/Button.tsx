import { ActivityIndicator, Pressable, View } from "react-native";
import type { IconName } from "@/constants/icons";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { impact } from "@/lib/haptics";
import { Icon } from "./Icon";
import { Text } from "./Text";

const VARIANTS = {
  primary: { box: "bg-lime active:bg-lime-pressed", text: "text-on-lime", spinner: COLORS.onLime },
  secondary: { box: "bg-glass-2 active:bg-glass-3", text: "text-ink", spinner: COLORS.ink },
  paper: { box: "bg-paper active:opacity-85", text: "text-on-paper", spinner: COLORS.onLime },
  danger: { box: "bg-down active:opacity-85", text: "text-on-lime", spinner: COLORS.onLime },
};

const SIZES = {
  sm: { box: "h-9 px-4 gap-1.5", text: "text-control", icon: 16 },
  md: { box: "h-12 px-5 gap-2", text: "text-body", icon: 18 },
  lg: { box: "h-14 px-6 gap-2", text: "text-lead", icon: 20 },
};

type ButtonProps = {
  children: string;
  onPress?: () => void;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};

export function Button({ children, onPress, variant = "primary", size = "md", icon, disabled, loading, className }: ButtonProps) {
  const v = VARIANTS[variant];
  const s = SIZES[size];
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={() => {
        impact();
        onPress?.();
      }}
      className={cn("flex-row items-center justify-center rounded-full", v.box, s.box, (disabled || loading) && "opacity-40", className)}
    >
      {loading ? (
        <ActivityIndicator color={v.spinner} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon ? <Icon name={icon} size={s.icon} className={v.text} strokeWidth={2} /> : null}
          <Text className={cn("font-semibold", s.text, v.text)}>{children}</Text>
        </View>
      )}
    </Pressable>
  );
}
