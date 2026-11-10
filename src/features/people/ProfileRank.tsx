import { View } from "react-native";
import { Delta } from "@/components/ui/Delta";
import { Tag } from "@/components/ui/Tag";
import type { Leader } from "@/types/social";

// Leaderboard place and the return that earned it, under the name.
export function ProfileRank({ leader }: { leader: Leader }) {
  return (
    <View className="flex-row items-center gap-2">
      <Tag tone="up" icon="trophy">{`#${leader.rank} on the leaderboard`}</Tag>
      <Delta value={leader.returnPct} size="sm" />
    </View>
  );
}
