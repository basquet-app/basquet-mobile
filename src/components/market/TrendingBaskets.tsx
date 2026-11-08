import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Section } from "@/components/layout/Section";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";
import { Spheres } from "./Spheres";

// The web TrendingBaskets (phone Home size): "Trending baskets" with See all, then compact rows of logos, name, holders and return.
export function TrendingBaskets({ baskets }: { baskets: Basket[] }) {
  const router = useRouter();
  return (
    <Section title="Trending baskets" action={{ label: "See all", onPress: () => router.push("/baskets") }} className="gap-2">
      <View>
        {baskets.map((b) => (
          <Pressable
            key={b.id}
            onPress={() => {
              tap();
              router.push(`/basket/${b.id}`);
            }}
            className="flex-row items-center gap-3 rounded-md px-4 py-2 active:bg-glass"
          >
            <Spheres items={b.allocation.slice(0, 3)} size={24} />
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-control font-semibold">
                {b.name}
              </Text>
              <Text numberOfLines={1} className="text-small text-ink-2">
                {b.holders.toLocaleString("en-US")} holders
              </Text>
            </View>
            <Delta value={b.returnPct} size="sm" />
          </Pressable>
        ))}
      </View>
    </Section>
  );
}
