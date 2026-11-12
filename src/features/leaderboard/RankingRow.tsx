import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import { tap } from "@/lib/haptics";
import type { Leader } from "@/types/social";
import { RankBadge } from "./RankBadge";
import { RankMove } from "./RankMove";

// The web GlobalRankingRow: medal and weekly move, avatar, name, basket, return. Your row is a glass card.
export function RankingRow({ leader, you }: { leader: Leader; you?: boolean }) {
  const router = useRouter();
  return (
    <View className={cn("flex-row items-center gap-3 rounded-md px-3 py-3", you && "border border-glass-line bg-glass-strong")}>
      <View className="w-7 items-center gap-0.5">
        <RankBadge rank={leader.rank} />
        <RankMove change={leader.rankChange} />
      </View>
      <Avatar name={leader.name} src={leader.avatar} size="md" />
      <View className="min-w-0 flex-1">
        <View className="flex-row items-center gap-2">
          <Text numberOfLines={1} className="shrink font-semibold">
            {leader.name}
          </Text>
          {you ? <Tag tone="accent">You</Tag> : null}
        </View>
        <Pressable
          onPress={() => {
            tap();
            router.push(leader.basketId ? `/basket/${leader.basketId}` : "/baskets");
          }}
          className="mt-0.5 flex-row items-center gap-1.5"
        >
          {leader.items ? <Spheres items={leader.items} size={20} /> : null}
          <Text numberOfLines={1} className="shrink text-small text-ink-2">
            {leader.basketName}
          </Text>
        </Pressable>
      </View>
      <Text className="text-control font-semibold text-up">{formatPct(leader.returnPct)}</Text>
    </View>
  );
}
