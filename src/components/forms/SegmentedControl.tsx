import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type SegmentedControlProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  /** Colour of the selected segment; red is for selling. */
  tone?: "ink" | "down";
  className?: string;
};

export function SegmentedControl<T extends string>({ options, value, onChange, tone = "ink", className }: SegmentedControlProps<T>) {
  return (
    <View className={cn("flex-row rounded-full bg-glass-2 p-1", className)}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable
            key={o}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => {
              if (!on) tap();
              onChange(o);
            }}
            className={cn("h-9 flex-1 items-center justify-center rounded-full", on && (tone === "down" ? "bg-down" : "bg-paper"))}
          >
            <Text className={cn("text-control font-semibold", on ? "text-on-paper" : "text-ink-2")}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
