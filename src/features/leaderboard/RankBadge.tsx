import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { Medal } from "./Medal";
import { isPodiumRank } from "./podium-tiers";

// Top three get a laurel wreath; other ranks sit in a wreath-sized slot so everything under them lines up.
export function RankBadge({ rank }: { rank: number }) {
  if (isPodiumRank(rank)) return <Medal rank={rank} />;
  return (
    <View accessibilityLabel={`Rank ${rank}`} className="size-7 items-center pt-1">
      <Text className="text-control font-semibold text-ink-2">{rank}</Text>
    </View>
  );
}
