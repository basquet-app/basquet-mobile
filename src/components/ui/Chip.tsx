import { Pressable } from "react-native";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { Text } from "./Text";

type ChipProps = {
  children: string;
  selected?: boolean;
  disabled?: boolean;
  /** White instead of lime when selected, e.g. next to a red Sell action. */
  neutral?: boolean;
  onPress?: () => void;
  className?: string;
};

// The web Chip: glass with a hairline, lime (or white) when pressed.
export function Chip({ children, selected, disabled, neutral, onPress, className }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={() => {
        tap();
        onPress?.();
      }}
      className={cn(
        "h-9 items-center justify-center rounded-full px-4 active:scale-97",
        selected ? (neutral ? "bg-paper" : "bg-lime") : "border border-glass-line bg-glass-2 active:bg-glass-3",
        disabled && "opacity-45",
        className,
      )}
    >
      <Text className={cn("text-control font-semibold", selected ? (neutral ? "text-on-paper" : "text-on-lime") : "text-ink")}>{children}</Text>
    </Pressable>
  );
}
