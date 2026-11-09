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

const TONES = {
  default: { box: "border border-glass-line bg-glass", ink: "text-ink", muted: "text-ink-2", spark: undefined },
  accent: { box: "bg-lime", ink: "text-on-lime", muted: "text-on-lime opacity-70", spark: "dark" as const },
  inverse: { box: "bg-paper", ink: "text-on-paper", muted: "text-on-paper opacity-70", spark: "dark" as const },
};

// How bumpy the ride is, coloured calm to wild.
const SWING_TONE: Record<NonNullable<Basket["swing"]>, TagTone> = { Low: "up", Medium: "neutral", High: "down" };

type BasketCardProps = {
  basket: Basket;
  tone?: keyof typeof TONES;
  className?: string;
  /** The Baskets page: the one-line idea under the name, and "You own $X" when you hold it. */
  description?: boolean;
};

// Basket card: logos and tag, name, who holds it, trend, then the return beside how much it swings.
export function BasketCard({ basket, tone = "default", className, description }: BasketCardProps) {
  const router = useRouter();
  const t = TONES[tone];
  const top = basket.allocation.slice(0, 4);
  const extra = basket.allocation.length - top.length;
  const owned = description ? heldValue(basket.id) : undefined;
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(`/basket/${basket.id}`);
      }}
      className={cn("gap-4 overflow-hidden rounded-lg p-5 active:opacity-90", t.box, className)}
    >
      <View className="min-h-8 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Spheres items={top} size={32} />
          {extra > 0 ? <Text className={cn("ml-2 text-caption font-semibold", t.muted)}>+{extra}</Text> : null}
        </View>
        {basket.tags?.[0] ? <Tag tone={tone === "accent" ? "neutral" : "accent"}>{basket.tags[0].label}</Tag> : null}
      </View>
      <View className="gap-1">
        <Text numberOfLines={1} className={cn("text-title font-semibold", t.ink)}>
          {basket.name}
        </Text>
        {description ? (
          <Text numberOfLines={2} className={cn("text-control", t.muted)}>
            {basket.description}
          </Text>
        ) : null}
        {owned ? <Text className="mt-1 text-control font-semibold text-lime">You own {formatUsd(owned)}</Text> : null}
      </View>
      <View className="flex-row items-center justify-between gap-3">
        <FriendsHolding friends={friendsHolding(basket.id)} textClassName={t.muted} className="min-w-0 flex-1" />
        <View className="flex-row items-center gap-1.5">
          <Icon name="users" size={16} className={tone === "default" ? "text-ink-2" : t.ink} />
          <Text accessibilityLabel={`${basket.holders} holders`} className={cn("text-small", t.muted)}>
            {basket.holders.toLocaleString("en-US")}
          </Text>
        </View>
      </View>
      <Sparkline values={basket.spark} tone={t.spark} className="h-10 w-full" />
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-row items-baseline gap-2">
          <Text className={cn("text-section font-semibold", tone === "default" ? (basket.returnPct < 0 ? "text-down" : "text-up") : t.ink)}>
            {basket.returnPct < 0 ? "↓" : "↑"} {formatPct(basket.returnPct)}
          </Text>
          <Text className={cn("text-small", t.muted)}>{basket.period}</Text>
        </View>
        {basket.swing ? <Tag tone={tone === "default" ? SWING_TONE[basket.swing] : "neutral"}>{`${basket.swing} swing`}</Tag> : null}
      </View>
    </Pressable>
  );
}
