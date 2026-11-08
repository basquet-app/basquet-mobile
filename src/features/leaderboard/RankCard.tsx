import { View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { Text } from "@/components/ui/Text";
import type { Leader } from "@/types/social";

function movement(change = 0) {
  if (change > 0) return `Up ${change} ${change === 1 ? "place" : "places"} this week.`;
  if (change < 0) return `Down ${-change} ${change === -1 ? "place" : "places"} this week.`;
  return "Same place as last week.";
}

// Your standing as a short story: rank, how you moved, and how close the next spot is.
export function RankCard({ mine, ahead, investors }: { mine: Leader; ahead?: Leader; investors: number }) {
  const router = useRouter();
  const gap = ahead ? (ahead.returnPct - mine.returnPct).toFixed(1) : null;
  return (
    <View className="mx-5 gap-2 rounded-lg bg-surface p-5">
      <Kicker>Your rank</Kicker>
      <Text className="text-heading font-semibold">
        #{mine.rank} of {investors.toLocaleString("en-US")}
      </Text>
      <Text className="text-control text-ink-2">
        {movement(mine.rankChange)}
        {ahead && gap ? ` ${gap}% behind ${ahead.name.split(" ")[0]} at #${ahead.rank}.` : ""}
      </Text>
      {mine.basketId ? (
        <Button size="sm" variant="secondary" icon="basket" className="mt-2 self-start" onPress={() => router.push(`/basket/${mine.basketId}`)}>
          {`View ${mine.basketName}`}
        </Button>
      ) : null}
    </View>
  );
}
