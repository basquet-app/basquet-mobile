import { returnPeriod } from "@/lib/return-period";
import { useRouter } from "expo-router";
import { Carousel } from "@/components/layout/Carousel";
import { Section } from "@/components/layout/Section";
import { Delta } from "@/components/ui/Delta";
import type { Basket } from "@/types/basket";
import { BasketMiniCard } from "./BasketMiniCard";
import { HoldersHeadline } from "./HoldersHeadline";

// Trending baskets as the same carousel cards as Your baskets: how many hold it, and its return.
export function TrendingBaskets({ baskets }: { baskets: Basket[] }) {
  const router = useRouter();
  return (
    <Section title="Trending baskets" action={{ label: "See all", onPress: () => router.push("/baskets") }}>
      <Carousel>
        {baskets.map((b) => (
          <BasketMiniCard key={b.id} basket={b} headline={<HoldersHeadline count={b.holders} />} detail={<Delta value={b.returnPct} period={returnPeriod(b)} size="sm" />} />
        ))}
      </Carousel>
    </Section>
  );
}
