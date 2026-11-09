import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";

type PositionCardProps = { basket: Basket; value: number; returnPct: number };

// A basket you hold on Home: what it's worth to you and how you're doing, not discovery info.
export function PositionCard({ basket, value, returnPct }: PositionCardProps) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(`/basket/${basket.id}`);
      }}
      className="w-60 gap-4 rounded-lg border border-glass-line bg-glass p-4 active:opacity-90"
    >
      <View className="flex-row items-center gap-2.5">
        <Spheres items={basket.allocation.slice(0, 3)} size={28} />
        <Text numberOfLines={1} className="min-w-0 flex-1 text-control font-semibold">
          {basket.name}
        </Text>
      </View>
      <View className="gap-0.5">
        <Text className="text-title font-semibold">{formatUsd(value)}</Text>
        <Delta value={returnPct} period="all time" size="sm" />
      </View>
      <Sparkline values={basket.spark} className="h-10 w-full" />
    </Pressable>
  );
}
