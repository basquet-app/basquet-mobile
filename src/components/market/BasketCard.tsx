import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";

const TONES = {
  default: { box: "border border-glass-line bg-glass", ink: "text-ink", muted: "text-ink-2", line: "bg-line", spark: undefined },
  accent: { box: "bg-lime", ink: "text-on-lime", muted: "text-on-lime opacity-70", line: "bg-on-lime opacity-15", spark: "dark" as const },
  inverse: { box: "bg-paper", ink: "text-on-paper", muted: "text-on-paper opacity-70", line: "bg-on-paper opacity-15", spark: "dark" as const },
};

type BasketCardProps = { basket: Basket; tone?: keyof typeof TONES; className?: string };

// The Figma BasketCard: logos and tags, name and idea, trend, curator, then the return with its period.
export function BasketCard({ basket, tone = "default", className }: BasketCardProps) {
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
      className={cn("gap-3 overflow-hidden rounded-lg p-5 active:opacity-90", t.box, className)}
    >
      <View className="min-h-8 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Spheres items={top} size={32} />
          {extra > 0 ? <Text className={cn("ml-2 text-caption font-semibold", t.muted)}>+{extra}</Text> : null}
        </View>
        {basket.tags?.[0] ? <Tag tone={tone === "default" ? "accent" : "neutral"}>{basket.tags[0].label}</Tag> : null}
      </View>
      <View className="gap-1">
        <Text numberOfLines={1} className={cn("text-title font-semibold", t.ink)}>
          {basket.name}
        </Text>
        <Text numberOfLines={2} className={cn("min-h-10 text-control", t.muted)}>
          {basket.description}
        </Text>
      </View>
      <Sparkline values={basket.spark} tone={t.spark} className="h-10 w-full" />
      <View className="flex-row items-center gap-2">
        <Avatar name={basket.curator.name} size="xs" />
        <Text className={cn("text-small", t.muted)}>@{basket.curator.handle}</Text>
      </View>
      <View className={cn("h-px", t.line)} />
      <View className="flex-row items-end justify-between">
        <View className="gap-0.5">
          <Text className={cn("text-caption", t.muted)}>{basket.period} return</Text>
          <Text className={cn("text-section font-semibold", tone === "default" ? (basket.returnPct < 0 ? "text-down" : "text-up") : t.ink)}>
            {basket.returnPct < 0 ? "↓" : "↑"} {formatPct(basket.returnPct)}
          </Text>
        </View>
        <Text className={cn("text-caption font-semibold", t.muted)}>
          Min ${basket.minAmount} · {basket.allocation.length} stocks
        </Text>
      </View>
    </Pressable>
  );
}
