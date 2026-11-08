import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

const MEDALS: Record<number, string> = { 1: "bg-gold", 2: "bg-silver", 3: "bg-bronze" };

// Gold, silver and bronze discs for the top three; a plain number below that.
export function RankBadge({ rank }: { rank: number }) {
  const medal = MEDALS[rank];
  return (
    <View className={cn("size-8 items-center justify-center rounded-full", medal ?? "bg-transparent")}>
      <Text className={cn("text-control font-bold", medal ? "text-on-lime" : "text-ink-2")}>{rank}</Text>
    </View>
  );
}
