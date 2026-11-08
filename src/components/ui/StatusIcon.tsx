import { View } from "react-native";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export type StatusKind = "ok" | "err" | "warn" | "info";

const KINDS: Record<StatusKind, [string, string]> = {
  ok: ["bg-lime", "text-on-lime"],
  err: ["bg-down-soft", "text-down"],
  warn: ["border border-glass-line bg-glass-2", "text-ink"],
  info: ["border border-glass-line bg-glass-2", "text-lime"],
};

// Big round status mark at the top of result screens.
export function StatusIcon({ kind, icon }: { kind: StatusKind; icon: IconName }) {
  return (
    <View className={cn("size-18 items-center justify-center rounded-full", KINDS[kind][0])}>
      <Icon name={icon} size={30} strokeWidth={2} className={KINDS[kind][1]} />
    </View>
  );
}
