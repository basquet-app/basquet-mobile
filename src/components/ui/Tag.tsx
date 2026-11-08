import { View } from "react-native";
import { cn } from "@/lib/cn";
import type { TagTone } from "@/types/basket";
import { Text } from "./Text";

const TONES: Record<TagTone, [string, string]> = {
  neutral: ["bg-glass-2", "text-ink-2"],
  accent: ["bg-up-soft", "text-lime"],
  up: ["bg-up-soft", "text-up"],
  down: ["bg-down-soft", "text-down"],
};

export function Tag({ children, tone = "neutral" }: { children: string; tone?: TagTone }) {
  return (
    <View className={cn("self-start rounded-full px-2.5 py-1", TONES[tone][0])}>
      <Text className={cn("text-caption font-semibold", TONES[tone][1])}>{children}</Text>
    </View>
  );
}
