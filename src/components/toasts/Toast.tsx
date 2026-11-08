import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import type { ToastInput } from "./toast-context";

// The web Toast: status disc, title and optional line, on surface-2 with a hairline.
export function Toast({ kind, title, description }: ToastInput) {
  return (
    <View className="w-full flex-row items-center gap-3 rounded-md border border-line bg-surface-2 py-3 pr-3.5 pl-3">
      <View className={cn("size-6 items-center justify-center rounded-full", kind === "err" ? "bg-down" : "bg-lime")}>
        <Icon name={kind === "err" ? "exclaim" : "check"} size={14} strokeWidth={2.5} className="text-on-lime" />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-control font-semibold">{title}</Text>
        {description ? <Text className="text-small text-ink-2">{description}</Text> : null}
      </View>
    </View>
  );
}
