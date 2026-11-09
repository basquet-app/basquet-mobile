import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Spheres } from "@/components/market/Spheres";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { friendsHolding } from "@/services/social";
import type { Basket } from "@/types/basket";
import { WeekArt } from "./WeekArt";

// The hero at the top of Baskets: its own glowing backdrop, the label, big logos, name and idea, the year's return, and Buy.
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
      <WeekArt spark={basket.spark} />
      <View className="gap-5 p-5">
        <View className="flex-row items-center gap-1.5">
          <Icon name="trophy" size={14} strokeWidth={2} className="text-lime" />
          <Text className="text-caption font-semibold tracking-label text-lime uppercase">Basket of the week</Text>
        </View>
        <View className="gap-3">
          <Spheres items={basket.allocation} size={44} />
          <Text className="text-heading font-semibold">{basket.name}</Text>
          <Text className="text-control text-ink-2">{basket.description}</Text>
        </View>
        <FriendsHolding friends={friendsHolding(basket.id)} />
        <View className="flex-row items-end justify-between pt-6">
          <View>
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
