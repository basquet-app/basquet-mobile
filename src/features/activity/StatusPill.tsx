import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

export type StatusTone = "done" | "pending" | "failed";

const TONES: Record<StatusTone, { box: string; text: string; icon: IconName }> = {
  done: { box: "bg-up-soft", text: "text-up", icon: "check" },
  pending: { box: "bg-amber-soft", text: "text-amber", icon: "clock" },
  failed: { box: "bg-down-soft", text: "text-down", icon: "x" },
};

// Completed in lime, still running in amber, failed in red.
export function StatusPill({ tone, label }: { tone: StatusTone; label: string }) {
  const t = TONES[tone];
  return (
    <View className={cn("flex-row items-center gap-1 rounded-full py-1.25 pl-2 pr-2.5", t.box)}>
      <Icon name={t.icon} size={14} className={t.text} />
      <Text className={cn("text-small font-semibold", t.text)}>{label}</Text>
    </View>
  );
}
