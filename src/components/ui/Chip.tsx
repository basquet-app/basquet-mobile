import { Pressable } from "react-native";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { Text } from "./Text";

type ChipProps = {
  children: string;
  selected?: boolean;
  onPress?: () => void;
  className?: string;
};

// Pill used for amounts, ranges and filters; the selected one turns lime.
export function Chip({ children, selected, onPress, className }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => {
        tap();
        onPress?.();
      }}
      className={cn("h-9 items-center justify-center rounded-full px-4", selected ? "bg-lime" : "bg-glass-2 active:bg-glass-3", className)}
    >
      <Text className={cn("text-control font-semibold", selected ? "text-on-lime" : "text-ink-2")}>{children}</Text>
    </Pressable>
  );
}
