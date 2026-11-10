import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { friendsHolding } from "@/services/social";
import type { Basket } from "@/types/basket";
import { WeekArt } from "./WeekArt";

export function BasketOfWeek({ basket }: { basket: Basket }) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(`/basket/${basket.id}`);
      }}
      className="mx-4 overflow-hidden rounded-lg border border-glass-line active:opacity-95"
    >
      <WeekArt />
      <View className="gap-4 p-5">
        <View className="flex-row items-center justify-between">
          <Tag tone="up" icon="trophy">
            Basket of the week
          </Tag>
          <Spheres items={basket.allocation.slice(0, 5)} size={28} />
        </View>

        <View className="gap-1.5">
          <Text className="text-heading font-semibold">{basket.name}</Text>
          <Text className="text-control text-ink-2">{basket.description}</Text>
        </View>

        <Sparkline values={basket.spark} className="h-16 w-full" />

        <View className="flex-row items-center justify-between gap-3">
          <View className="min-w-0 flex-1 gap-0.5">
            <Delta value={basket.returnPct} size="lg" />
            <Text className="text-small text-ink-2">
              past {basket.period} · {basket.holders.toLocaleString("en-US")} holders
            </Text>
          </View>
          <Button onPress={() => router.push({ pathname: "/buy/[id]", params: { id: basket.id } })}>Buy</Button>
        </View>

        <FriendsHolding friends={friendsHolding(basket.id)} className="border-t border-glass-line pt-4" />
      </View>
    </Pressable>
  );
}
