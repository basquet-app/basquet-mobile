import { View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Button } from "@/components/ui/Button";
import { Glyph } from "@/components/ui/Glyph";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";

type Copy = { icon: IconName; title: string; line: string; action?: { label: string; href: Href } };

export type ProfileTab = "Posts" | "Created" | "Holding";

// Your own profile nudges you to act; someone else's just says what will appear.
function copyFor(tab: ProfileTab, mine: boolean, first: string): Copy {
  if (tab === "Posts")
    return mine
      ? { icon: "send", title: "Share your first trade", line: "Post when you buy or sell, and friends see it in their Feed.", action: { label: "Find a basket", href: "/baskets" } }
      : { icon: "send", title: "No posts yet", line: `When ${first} shares a trade or a note, it shows up here.` };
  if (tab === "Created")
    return mine
      ? { icon: "basket", title: "Build your first basket", line: "Pick a few stocks, set the weights and share it.", action: { label: "Build a basket", href: "/build" } }
      : { icon: "basket", title: "No baskets yet", line: `Baskets ${first} builds will show up here.` };
  return mine
    ? { icon: "wallet", title: "Nothing held yet", line: "Buy a basket from $5 and it shows up here.", action: { label: "Explore baskets", href: "/baskets" } }
    : { icon: "wallet", title: "Not holding any baskets", line: `Baskets ${first} buys will show up here.` };
}

export function ProfileEmpty({ tab, mine, first }: { tab: ProfileTab; mine: boolean; first: string }) {
  const router = useRouter();
  const c = copyFor(tab, mine, first);
  const action = c.action;
  return (
    <View className="items-center gap-2 px-8 pb-8 pt-6">
      <View className="mb-2 size-16 items-center justify-center rounded-full bg-glass-2">
        <Glyph icon={c.icon} size={30} className="text-lime" />
      </View>
      <Text className="text-section font-semibold">{c.title}</Text>
      <Text className="text-center text-control text-ink-2">{c.line}</Text>
      {action ? (
        <Button size="sm" variant="tertiary" className="mt-3" onPress={() => router.push(action.href)}>
          {action.label}
        </Button>
      ) : null}
    </View>
  );
}
