import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { formatPct } from "@/lib/format";
import type { Leader } from "@/types/social";

// Leaderboard place and the return that earned it, as one lime pill.
export function ProfileRank({ leader }: { leader: Leader }) {
  return (
    <View
      accessibilityLabel={`Rank ${leader.rank} on the leaderboard, ${formatPct(leader.returnPct)} return`}
      className="h-8 flex-row items-center gap-2 self-start rounded-full bg-up-soft pl-2.5 pr-3"
    >
      <Icon name="trophy" size={15} className="text-lime" />
      <Text className="text-small font-semibold text-lime">{`#${leader.rank}`}</Text>
      <View className="h-3.5 w-px bg-lime opacity-30" />
      <Text className="text-small font-semibold text-lime">{formatPct(leader.returnPct)}</Text>
    </View>
  );
}
