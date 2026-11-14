import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";

type BasketMiniCardProps = {
  basket: Basket;
  /** The big figure: text, or a node such as the holders count with its icon. */
  headline: ReactNode;
  detail: ReactNode;
  /** Extra lines under the trend, e.g. the idea, friends and swing on the Baskets page. */
  footer?: ReactNode;
  /** Colours the trend to match the detail's return rather than the basket's year. */
  up?: boolean;
  className?: string;
};

// The Home carousel card: logos and name, one big figure, a detail line, then the trend.
export function BasketMiniCard({ basket, headline, detail, footer, up, className }: BasketMiniCardProps) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(`/basket/${basket.id}`);
      }}
      className={cn("w-60 gap-4 rounded-lg border border-glass-line bg-glass p-4 active:opacity-90", className)}
    >
      <View className="flex-row items-center gap-2.5">
        <Spheres items={basket.allocation.slice(0, 3)} size={28} />
        <Text numberOfLines={1} className="min-w-0 flex-1 text-control font-semibold">
          {basket.name}
        </Text>
      </View>
      <View className="gap-0.5">
        {typeof headline === "string" ? <Text className="text-title font-semibold">{headline}</Text> : headline}
        {detail}
      </View>
      <Sparkline values={basket.spark} up={up} className="h-10 w-full" />
      {footer}
    </Pressable>
  );
}
