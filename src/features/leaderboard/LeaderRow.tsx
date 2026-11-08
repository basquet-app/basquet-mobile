import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Leader } from "@/types/social";
import { RankBadge } from "./RankBadge";
import { RankMove } from "./RankMove";

export function LeaderRow({ leader, mine }: { leader: Leader; mine?: boolean }) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        tap();
        if (leader.basketId) router.push(`/basket/${leader.basketId}`);
      }}
      className={cn("flex-row items-center gap-3 px-5 py-3 active:bg-glass", mine && "bg-up-soft")}
    >
      <View className="items-center gap-0.5">
        <RankBadge rank={leader.rank} />
        <RankMove change={leader.rankChange} />
      </View>
      <Avatar name={leader.name} size="md" />
      <View className="min-w-0 flex-1 gap-0.5">
        <Text numberOfLines={1} className="font-semibold">
          {mine ? "You" : leader.name}
        </Text>
        <Text numberOfLines={1} className="text-small text-ink-2">
          {leader.basketName}
        </Text>
      </View>
      <Delta value={leader.returnPct} size="sm" />
    </Pressable>
  );
}
