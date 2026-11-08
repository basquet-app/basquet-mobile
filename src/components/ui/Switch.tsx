import { Pressable } from "react-native";
import Animated, { LinearTransition } from "react-native-reanimated";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type SwitchProps = { checked: boolean; onChange: (checked: boolean) => void; label: string; disabled?: boolean };

// The web phone switch: compact grey track with a hairline, knob turns lime and slides over when on.
export function Switch({ checked, onChange, label, disabled }: SwitchProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={() => {
        tap();
        onChange(!checked);
      }}
      className={cn("h-6 w-10 flex-row items-center rounded-full border border-glass-line bg-glass-3 p-1", checked ? "justify-end" : "justify-start", disabled && "opacity-45")}
    >
      <Animated.View layout={LinearTransition.duration(200)} className={cn("size-4 rounded-full", checked ? "bg-lime" : "bg-ink-3")} />
    </Pressable>
  );
}
