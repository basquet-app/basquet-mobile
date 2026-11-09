import { Carousel } from "@/components/layout/Carousel";
import { Section } from "@/components/layout/Section";
import { BasketMiniCard } from "@/components/market/BasketMiniCard";
import { Delta } from "@/components/ui/Delta";
import type { Basket } from "@/types/basket";

type BasketShelfProps = { title: string; baskets: Basket[]; onSeeAll: () => void };

// One section of the Baskets page: a title with See all, then the baskets as the Home-style carousel cards.
export function BasketShelf({ title, baskets, onSeeAll }: BasketShelfProps) {
  if (!baskets.length) return null;
  return (
    <Section title={title} action={{ label: "See all", onPress: onSeeAll }}>
      <Carousel>
        {baskets.map((b) => (
          <BasketMiniCard key={b.id} basket={b} headline={`${b.holders.toLocaleString("en-US")} holders`} detail={<Delta value={b.returnPct} period={b.period} size="sm" />} />
        ))}
      </Carousel>
    </Section>
  );
}
