import { Fragment } from "react";
import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Text } from "@/components/ui/Text";

type Stat = { label: string; value: number };

export function ProfileStats({ stats }: { stats: Stat[] }) {
  return (
    <Glass radius="md" className="flex-row py-3">
      {stats.map((s, i) => (
        <Fragment key={s.label}>
          {i > 0 ? <View className="my-1 w-px bg-line" /> : null}
          <View accessibilityLabel={`${s.value} ${s.label}`} className="flex-1 items-center gap-0.5">
            <Text className="text-section font-semibold tabular-nums">{s.value.toLocaleString("en-US")}</Text>
            <Text className="text-caption text-ink-2">{s.label}</Text>
          </View>
        </Fragment>
      ))}
    </Glass>
  );
}
