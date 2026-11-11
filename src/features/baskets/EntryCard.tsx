import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";

type EntryCardProps = { icon: IconName; title: string; detail: string; href: Href };

// A quiet glass row into another page (Build your own, Learn); it sits under the basket of the week without competing with it.
export function EntryCard({ icon, title, detail, href }: EntryCardProps) {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        tap();
        router.push(href);
      }}
      className="flex-row items-center gap-3 rounded-lg border border-glass-line bg-glass px-4 py-3.5 active:bg-glass-2"
    >
      <View className="size-9 items-center justify-center rounded-full bg-glass-2">
        <Icon name={icon} size={18} strokeWidth={2} className="text-lime" />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-control font-semibold">{title}</Text>
        <Text className="text-small text-ink-2">{detail}</Text>
      </View>
      <Icon name="chevron-right" size={18} className="text-ink-3" />
    </Pressable>
  );
}
