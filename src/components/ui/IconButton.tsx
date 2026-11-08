import { Pressable } from "react-native";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { Icon } from "./Icon";

type IconButtonProps = {
  icon: IconName;
  label: string;
  onPress?: () => void;
  tone?: "glass" | "lime";
  size?: "sm" | "md";
  className?: string;
};

export function IconButton({ icon, label, onPress, tone = "glass", size = "md", className }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={() => {
        tap();
        onPress?.();
      }}
      className={cn(
        "items-center justify-center rounded-full",
        size === "sm" ? "size-9" : "size-11",
        tone === "lime" ? "bg-lime active:bg-lime-pressed" : "bg-glass-2 active:bg-glass-3",
        className,
      )}
    >
      <Icon name={icon} size={size === "sm" ? 18 : 20} className={tone === "lime" ? "text-on-lime" : "text-ink"} strokeWidth={tone === "lime" ? 2 : 1.5} />
    </Pressable>
  );
}
