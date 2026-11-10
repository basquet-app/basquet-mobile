import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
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

// The hero at the top of Baskets: glowing backdrop, badge, logos, idea, friends, return, and Buy.
export function BasketOfWeek({ basket }: { basket: Basket }) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(`/basket/${basket.id}`);
      }}
      className="mx-4 overflow-hidden rounded-xl border border-glass-line active:opacity-95"
    >
      <WeekArt />
      <View className="gap-4 p-5">
        <Tag tone="up" icon="trophy">
          Basket of the week
        </Tag>

        <View className="gap-3">
          <Spheres items={basket.allocation} size={48} />
          <View className="gap-1.5">
            <Text className="text-heading font-semibold">{basket.name}</Text>
            <Text className="text-control text-ink-2">{basket.description}</Text>
          </View>
          <FriendsHolding friends={friendsHolding(basket.id)} />
        </View>

        <View className="flex-row items-end justify-between border-t border-glass-line pt-4">
          <View className="min-w-0 gap-0.5 pr-3">
            <Delta value={basket.returnPct} size="lg" />
            <Text className="text-small text-ink-2">
              past {basket.period} · {basket.holders.toLocaleString("en-US")} holders
            </Text>
          </View>
          <Button onPress={() => router.push({ pathname: "/buy/[id]", params: { id: basket.id } })}>Buy</Button>
        </View>
      </View>
    </Pressable>
  );
}
