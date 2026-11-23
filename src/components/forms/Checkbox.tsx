import { Pressable } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type CheckboxProps = { checked: boolean; onChange: (checked: boolean) => void; label: string };

// A square box for statements you confirm (a switch reads as a setting): hairline when empty, lime with a check when ticked.
export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      hitSlop={8}
      onPress={() => {
        tap();
        onChange(!checked);
      }}
      className={cn("size-6 items-center justify-center rounded-2xs border", checked ? "border-lime bg-lime" : "border-glass-line bg-glass-3")}
    >
      {checked ? <Icon name="check" size={16} className="text-canvas" /> : null}
    </Pressable>
  );
}
