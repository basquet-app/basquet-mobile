import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Avatar } from "@/components/ui/Avatar";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Text } from "@/components/ui/Text";
import type { Person } from "@/types/person";

const STATS = [
  ["Baskets", "3"],
  ["Copied by", "41"],
  ["Gifts sent", "6"],
];

// Figma profile header: big avatar, name, X handle badge, a line about you, then three stats.
export function ProfileHead({ me, rank }: { me: Person; rank?: number }) {
  return (
    <View className="gap-5">
      <View className="items-center gap-2.5">
        <Avatar name={me.name} size="2xl" />
        <Text className="text-heading font-semibold">{me.name}</Text>
        <View className="h-7 flex-row items-center gap-1.5 rounded-full border border-glass-line bg-glass-2 px-3">
          <BrandIcon name="x" size={13} />
          <Text className="text-small font-semibold">@{me.handle}</Text>
        </View>
        <Text className="text-small text-ink-2">3 baskets{rank ? ` · #${rank} on the leaderboard` : ""} · Joined Nov 2026</Text>
      </View>
      <Glass className="flex-row p-5">
        {STATS.map(([k, v], i) => (
          <View key={k} className={i ? "flex-1 border-l border-line pl-3.5" : "flex-1"}>
            <Text className="text-caption text-ink-2">{k}</Text>
            <Text className="text-section font-semibold">{v}</Text>
          </View>
        ))}
      </Glass>
    </View>
  );
}
