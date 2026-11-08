import { Pressable, View } from "react-native";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { tap } from "@/lib/haptics";

type Action = { icon: IconName; label: string; onPress: () => void };

// Quick actions under the balance: four round Liquid Glass icons with one-word labels, no panel.
export function ActionRow({ items }: { items: Action[] }) {
  return (
    <View className="flex-row px-4">
      {items.map((a) => (
          <Pressable
            key={a.label}
            accessibilityRole="button"
            onPress={() => {
              tap();
              a.onPress();
            }}
            className="flex-1 items-center gap-2 active:opacity-70"
          >
            <View className="size-12 items-center justify-center rounded-full">
              <GlassSurface shape="circle" />
              <Icon name={a.icon} size={20} />
            </View>
            <Text className="text-caption font-medium text-ink-2">{a.label}</Text>
          </Pressable>
      ))}
    </View>
  );
}
