import { View } from "react-native";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import type { ToastInput } from "./toast-context";

// The web Toast on Liquid Glass: a capsule with the status disc, title and optional line.
export function Toast({ kind, title, description }: ToastInput) {
  return (
    <View className="w-full flex-row items-center gap-3 rounded-full py-3 pr-5 pl-3">
      {/* A dark tint keeps the text readable over bright content while it still reads as glass. */}
      <GlassSurface tint="#0b0c09B3" />
      <View className={cn("size-7 items-center justify-center rounded-full", kind === "err" ? "bg-down" : "bg-lime")}>
        <Icon name={kind === "err" ? "exclaim" : "check"} size={15} strokeWidth={2.5} className="text-on-lime" />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-control font-semibold">{title}</Text>
        {description ? <Text className="text-small text-ink-2">{description}</Text> : null}
      </View>
    </View>
  );
}
