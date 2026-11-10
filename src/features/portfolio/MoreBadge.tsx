import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

export function MoreBadge({ count, size }: { count: number; size: "sm" | "md" }) {
  return (
    <View className={cn("items-center justify-center rounded-full bg-glass-3", size === "sm" ? "size-6" : "size-7")}>
      <Text className={cn("font-semibold text-ink-2", size === "sm" ? "text-tiny" : "text-caption")}>+{count}</Text>
    </View>
  );
}
