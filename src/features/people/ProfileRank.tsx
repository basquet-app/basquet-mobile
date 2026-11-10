import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import type { Leader } from "@/types/social";

// Leaderboard place and the return that earned it, as one lime pill.
export function ProfileRank({ leader, className }: { leader: Leader; className?: string }) {
  return (
    <View
      accessibilityLabel={`Rank ${leader.rank} on the leaderboard, ${formatPct(leader.returnPct)} return`}
      className={cn("h-6.5 flex-row items-center gap-1.5 self-start rounded-full bg-up-soft pl-2 pr-2.5", className)}
    >
      <Icon name="trophy" size={13} className="text-lime" />
      <Text className="text-caption font-semibold text-lime">{`#${leader.rank}`}</Text>
      <View className="h-3 w-px bg-lime opacity-30" />
      <Text className="text-caption font-semibold text-lime">{formatPct(leader.returnPct)}</Text>
    </View>
  );
}
