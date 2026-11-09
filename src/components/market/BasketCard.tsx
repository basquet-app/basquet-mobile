import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatPct, formatUsd } from "@/lib/format";
import { tap } from "@/lib/haptics";
import { heldValue } from "@/services/portfolio";
import { friendsHolding } from "@/services/social";
import type { Basket, TagTone } from "@/types/basket";
import { Spheres } from "./Spheres";

// How bumpy the ride is, coloured calm to wild.
const SWING_TONE: Record<NonNullable<Basket["swing"]>, TagTone> = { Low: "up", Medium: "neutral", High: "down" };

type BasketCardProps = {
  basket: Basket;
  className?: string;
  /** The Baskets page: the one-line idea under the name, and "You own $X" when you hold it. */
  description?: boolean;
};

// Basket card: logos and tag, name, who holds it, trend, then the return beside how much it swings.
export function BasketCard({ basket, className, description }: BasketCardProps) {
  const router = useRouter();
  const top = basket.allocation.slice(0, 4);
  const extra = basket.allocation.length - top.length;
  const owned = description ? heldValue(basket.id) : undefined;
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(`/basket/${basket.id}`);
      }}
      className={cn("gap-4 overflow-hidden rounded-lg border border-glass-line bg-glass p-5 active:opacity-90", className)}
    >
      <View className="min-h-8 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Spheres items={top} size={32} />
          {extra > 0 ? <Text className="ml-2 text-caption font-semibold text-ink-2">+{extra}</Text> : null}
        </View>
        {basket.tags?.[0] ? <Tag tone="accent">{basket.tags[0].label}</Tag> : null}
      </View>
      <View className="gap-1">
        <Text numberOfLines={1} className="text-title font-semibold">
          {basket.name}
        </Text>
        {description ? (
          <Text numberOfLines={2} className="text-control text-ink-2">
            {basket.description}
          </Text>
        ) : null}
      </View>
      {owned ? (
        <View className="flex-row items-center gap-2 rounded-md bg-glass-2 px-3 py-2.5">
          <Icon name="wallet" size={16} className="text-lime" />
          <Text className="flex-1 text-small text-ink-2">You own</Text>
          <Text className="text-control font-semibold">{formatUsd(owned)}</Text>
        </View>
      ) : null}
      <View className="flex-row items-center justify-between gap-3">
        <FriendsHolding friends={friendsHolding(basket.id)} className="min-w-0 flex-1" />
        <View className="flex-row items-center gap-1.5">
          <Icon name="users" size={16} className="text-ink-2" />
          <Text accessibilityLabel={`${basket.holders} holders`} className="text-small text-ink-2">
            {basket.holders.toLocaleString("en-US")}
          </Text>
        </View>
      </View>
      <Sparkline values={basket.spark} className="h-10 w-full" />
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-row items-baseline gap-2">
          <Text className={cn("text-section font-semibold", basket.returnPct < 0 ? "text-down" : "text-up")}>
            {basket.returnPct < 0 ? "↓" : "↑"} {formatPct(basket.returnPct)}
          </Text>
          <Text className="text-small text-ink-2">{basket.period}</Text>
        </View>
        {basket.swing ? <Tag tone={SWING_TONE[basket.swing]}>{`${basket.swing} swing`}</Tag> : null}
      </View>
    </Pressable>
  );
}
