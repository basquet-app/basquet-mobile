import { returnLabel } from "@/lib/return-period";
import { SITE_LABEL } from "@/lib/share";
import { View } from "react-native";
import { LogoMark } from "@/components/brand/LogoMark";
import { Text } from "@/components/ui/Text";
import { formatPct } from "@/lib/format";
import type { Basket } from "@/types/basket";

// The lime share card shown after a buy: basket, its return, who holds it.
export function ShareCard({ basket, handle }: { basket: Basket; handle: string }) {
  return (
    <View className="w-full gap-3.5 rounded-lg bg-lime p-5.5">
      <View className="flex-row items-center justify-between">
        <Text className="text-control font-semibold text-on-lime">{basket.name}</Text>
        <View className="flex-row items-center gap-1">
          <LogoMark size={18} dark />
          <Text className="text-control font-bold text-on-lime">basquet</Text>
        </View>
      </View>
      <Text className="text-amount font-semibold text-on-lime">
        {basket.returnPct < 0 ? "↓" : "↑"} {formatPct(Math.abs(basket.returnPct)).replace("+", "")}
      </Text>
      <View className="flex-row items-center justify-between">
        <Text className="text-control font-semibold text-on-lime">
          @{handle} · {returnLabel(basket)}
        </Text>
        <Text className="text-control font-semibold text-on-lime">{SITE_LABEL}</Text>
      </View>
    </View>
  );
}
