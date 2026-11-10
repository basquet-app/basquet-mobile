import { GlassList } from "@/components/layout/GlassList";
import { Section } from "@/components/layout/Section";
import { BasketRow } from "@/components/market/BasketRow";
import type { Basket } from "@/types/basket";

export function ProfileBaskets({ title, baskets }: { title: string; baskets: Basket[] }) {
  if (!baskets.length) return null;
  return (
    <Section title={title} className="pt-6">
      <GlassList className="mx-4">
        {baskets.map((b) => (
          <BasketRow key={b.id} basket={b} />
        ))}
      </GlassList>
    </Section>
  );
}
