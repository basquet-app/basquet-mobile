import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";

type BasketMiniCardProps = { basket: Basket; headline: string; detail: ReactNode; /** Width override, e.g. full width on Portfolio. */ className?: string };

// The Home carousel card: logos and name, one big figure, a detail line, then the trend.
export function BasketMiniCard({ basket, headline, detail, className }: BasketMiniCardProps) {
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
        <Text className="text-title font-semibold">{headline}</Text>
        {detail}
      </View>
      <Sparkline values={basket.spark} className="h-10 w-full" />
    </Pressable>
  );
}
