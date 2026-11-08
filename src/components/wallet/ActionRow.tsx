import { Fragment } from "react";
import { Pressable, View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { tap } from "@/lib/haptics";

type Action = { icon: IconName; label: string; onPress: () => void };

// Quick actions under the balance: a glass panel of round Liquid Glass icons split by hairlines.
export function ActionRow({ items }: { items: Action[] }) {
  return (
    <Glass className="mx-4 flex-row px-1 py-4">
      {items.map((a, i) => (
        <Fragment key={a.label}>
          {i > 0 ? <View className="my-3 w-px bg-line" /> : null}
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              tap();
              a.onPress();
            }}
            className="flex-1 items-center gap-2 active:opacity-70"
          >
            <View className="size-12 items-center justify-center rounded-full">
              <GlassSurface interactive />
              <Icon name={a.icon} size={20} />
            </View>
            <Text className="text-caption font-medium text-ink-2">{a.label}</Text>
          </Pressable>
        </Fragment>
      ))}
    </Glass>
  );
}
