import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import { tap } from "@/lib/haptics";
import { friendsHolding } from "@/services/social";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";

const TONES = {
  default: { box: "border border-glass-line bg-glass", ink: "text-ink", muted: "text-ink-2", spark: undefined },
  accent: { box: "bg-lime", ink: "text-on-lime", muted: "text-on-lime opacity-70", spark: "dark" as const },
  inverse: { box: "bg-paper", ink: "text-on-paper", muted: "text-on-paper opacity-70", spark: "dark" as const },
};

type BasketCardProps = { basket: Basket; tone?: keyof typeof TONES; className?: string; /** Show the one-line idea under the name (the Baskets page). */ description?: boolean };

// Basket card kept to the essentials: logos and tag, name, friends who hold it, trend, the return with its period, and holders.
export function BasketCard({ basket, tone = "default", className, description }: BasketCardProps) {
  const router = useRouter();
  const t = TONES[tone];
  const top = basket.allocation.slice(0, 4);
  const extra = basket.allocation.length - top.length;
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
      </View>
      <FriendsHolding friends={friendsHolding(basket.id)} textClassName={t.muted} />
      <Sparkline values={basket.spark} tone={t.spark} className="h-10 w-full" />
      <View className="flex-row items-baseline justify-between gap-3">
        <View className="flex-row items-baseline gap-2">
          <Text className={cn("text-section font-semibold", tone === "default" ? (basket.returnPct < 0 ? "text-down" : "text-up") : t.ink)}>
            {basket.returnPct < 0 ? "↓" : "↑"} {formatPct(basket.returnPct)}
          </Text>
          <Text className={cn("text-small", t.muted)}>{basket.period}</Text>
        </View>
        <View className="flex-row items-center gap-1.5">
          <Icon name="users" size={16} className={tone === "default" ? "text-ink-2" : t.ink} />
          <Text accessibilityLabel={`${basket.holders} holders`} className={cn("text-small", t.muted)}>
            {basket.holders.toLocaleString("en-US")}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
