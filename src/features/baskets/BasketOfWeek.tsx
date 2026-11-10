import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Spheres } from "@/components/market/Spheres";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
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
      <View pointerEvents="none" className="absolute -right-6 -top-4 opacity-15">
        <Icon name="trophy" size={150} strokeWidth={1} className="text-lime" />
      </View>
      <View className="gap-5 p-5">
        <Tag tone="up" icon="trophy">
          Basket of the week
        </Tag>

        <View className="gap-1">
          <Delta value={basket.returnPct} size="xl" />
          <Text className="text-small text-ink-2">
            past {basket.period} · {basket.holders.toLocaleString("en-US")} holders
          </Text>
        </View>

        <View className="gap-2">
          <View className="flex-row items-center gap-2.5">
            <Spheres items={basket.allocation.slice(0, 3)} size={28} />
            <Text numberOfLines={1} className="min-w-0 flex-1 text-title font-semibold">
              {basket.name}
            </Text>
          </View>
          <Text className="text-control text-ink-2">{basket.description}</Text>
        </View>

        <View className="flex-row items-center justify-between gap-3">
          <FriendsHolding friends={friendsHolding(basket.id)} className="min-w-0 flex-1" />
          <Button onPress={() => router.push({ pathname: "/buy/[id]", params: { id: basket.id } })}>Buy</Button>
        </View>
      </View>
    </Pressable>
  );
}
