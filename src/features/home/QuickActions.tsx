import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

const ACTIONS: { label: string; icon: IconName; href: Href; lime?: boolean }[] = [
  { label: "Add money", icon: "plus", href: "/deposit", lime: true },
  { label: "Gift", icon: "gift", href: "/gift" },
  { label: "Build", icon: "basket", href: "/build" },
  { label: "Portfolio", icon: "pie", href: "/portfolio" },
];

// The things only Basquet does, one tap from Home.
export function QuickActions() {
  const router = useRouter();
  return (
    <View className="flex-row justify-between px-6">
      {ACTIONS.map((a) => (
        <Pressable
          key={a.label}
          onPress={() => {
            tap();
            router.push(a.href);
          }}
          className="items-center gap-2 active:opacity-70"
        >
          <View className={cn("size-14 items-center justify-center rounded-full", a.lime ? "bg-lime" : "bg-glass-2")}>
            <Icon name={a.icon} size={22} className={a.lime ? "text-on-lime" : "text-ink"} strokeWidth={a.lime ? 2 : 1.5} />
          </View>
          <Text className="text-small font-medium text-ink-2">{a.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
