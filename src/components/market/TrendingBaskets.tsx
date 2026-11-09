import { useRouter } from "expo-router";
import { Carousel } from "@/components/layout/Carousel";
import { Section } from "@/components/layout/Section";
import { Delta } from "@/components/ui/Delta";
import type { Basket } from "@/types/basket";
import { BasketMiniCard } from "./BasketMiniCard";

// Trending baskets as the same carousel cards as Your baskets: how many hold it, and its return.
export function TrendingBaskets({ baskets }: { baskets: Basket[] }) {
  const router = useRouter();
  return (
    <Section title="Trending baskets" action={{ label: "See all", onPress: () => router.push("/baskets") }}>
      <Carousel>
        {baskets.map((b) => (
          <BasketMiniCard key={b.id} basket={b} headline={`${b.holders.toLocaleString("en-US")} holders`} detail={<Delta value={b.returnPct} period={b.period} size="sm" />} />
        ))}
      </Carousel>
    </Section>
  );
}
