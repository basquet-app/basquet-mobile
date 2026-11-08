import { View } from "react-native";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export function Radio({ checked }: { checked: boolean }) {
  return (
    <View className={cn("size-6 items-center justify-center rounded-full", checked ? "bg-lime" : "border-outline border-ink-3")}>
      {checked ? <Icon name="check" size={14} strokeWidth={2.2} className="text-on-lime" /> : null}
    </View>
  );
}
