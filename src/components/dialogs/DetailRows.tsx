import type { ReactNode } from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

export type DetailRow = { label: string; value: ReactNode };

// Label / value pairs in a glass box with hairlines, as in the web dialogs.
export function DetailRows({ rows }: { rows: DetailRow[] }) {
  return (
    <View className="w-full rounded-md border border-glass-line bg-glass-2 px-4 py-1">
      {rows.map((row, i) => (
        <View key={row.label} className={cn("flex-row justify-between gap-3 py-2.75", i > 0 && "border-t border-line")}>
          <Text className="text-control text-ink-2">{row.label}</Text>
          {typeof row.value === "string" ? <Text className="text-control font-semibold">{row.value}</Text> : row.value}
        </View>
      ))}
    </View>
  );
}
