import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Delta } from "@/components/ui/Delta";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";

// Card for horizontal carousels; the featured basket is solid lime.
export function BasketCard({ basket, className }: { basket: Basket; className?: string }) {
  const router = useRouter();
  const lime = basket.featured;
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(`/basket/${basket.id}`);
      }}
      className={cn("w-64 gap-3 rounded-lg p-5 active:opacity-90", lime ? "bg-lime" : "bg-surface", className)}
    >
      <View className="flex-row items-center justify-between">
        <Spheres items={basket.allocation.slice(0, 4)} size={28} />
        {basket.tags?.[0] && !lime ? <Tag tone={basket.tags[0].tone}>{basket.tags[0].label}</Tag> : null}
      </View>
      <View className="gap-1">
        <Text numberOfLines={1} className={cn("text-title font-semibold", lime && "text-on-lime")}>
          {basket.name}
        </Text>
        <Text numberOfLines={2} className={cn("min-h-10 text-control", lime ? "text-on-lime opacity-70" : "text-ink-2")}>
          {basket.description}
        </Text>
      </View>
      {lime ? null : <Sparkline values={basket.spark} className="h-10 w-full" />}
      <View className="flex-row items-end justify-between">
        <View className="gap-0.5">
          <Text className={cn("text-caption", lime ? "text-on-lime opacity-70" : "text-ink-2")}>{basket.period} return</Text>
          {lime ? <Text className="text-section font-semibold text-on-lime">↑ +{basket.returnPct}%</Text> : <Delta value={basket.returnPct} size="lg" />}
        </View>
        <Text className={cn("text-caption", lime ? "text-on-lime opacity-70" : "text-ink-2")}>{basket.holders.toLocaleString("en-US")} holders</Text>
      </View>
    </Pressable>
  );
}
