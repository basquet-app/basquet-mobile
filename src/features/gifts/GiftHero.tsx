import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";

// The top of Send a gift: the chosen basket's logos with a gift badge, the amount big, and what it buys. Updates as you pick.
export function GiftHero({ basket, amount, to }: { basket: Basket; amount: number; to: string }) {
  return (
    <View className="items-center gap-3 px-4 pt-2">
      <View>
        <Spheres items={basket.allocation.slice(0, 3)} size={44} />
        <View className="absolute -right-2 -bottom-1 size-7 items-center justify-center rounded-full border-2 border-canvas bg-lime">
          <Icon name="gift" size={14} strokeWidth={2} className="text-on-lime" />
        </View>
      </View>
      <Text className="text-amount font-semibold">{formatUsdShort(amount)}</Text>
      <Text className="text-center text-control text-ink-2">
        of <Text className="text-control font-semibold">{basket.name}</Text>
        {to ? ` for ${to}` : ""}
      </Text>
    </View>
  );
}
