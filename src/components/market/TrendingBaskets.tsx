import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Section } from "@/components/layout/Section";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";

// Trending baskets in one glass panel: logos, name and holders, a small trend, then the return.
export function TrendingBaskets({ baskets }: { baskets: Basket[] }) {
  const router = useRouter();
  return (
    <Section title="Trending baskets" action={{ label: "See all", onPress: () => router.push("/baskets") }}>
      <View className="mx-4 overflow-hidden rounded-lg border border-glass-line bg-glass">
        {baskets.map((b, i) => (
          <Pressable
            key={b.id}
            onPress={() => {
              tap();
              router.push(`/basket/${b.id}`);
            }}
            className={cn("flex-row items-center gap-3 px-4 py-3.5 active:bg-glass-2", i > 0 && "border-t border-glass-line")}
          >
            <Spheres items={b.allocation.slice(0, 2)} size={28} />
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-control font-semibold">
                {b.name}
              </Text>
              <Text numberOfLines={1} className="text-small text-ink-2">
                {b.holders.toLocaleString("en-US")} holders
              </Text>
            </View>
            <Sparkline values={b.spark} className="h-7 w-12" />
            <View className="w-18 items-end">
              <Delta value={b.returnPct} size="sm" />
              <Text className="text-caption text-ink-3">{b.period}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </Section>
  );
}
