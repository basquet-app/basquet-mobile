import { useState } from "react";
import { useRouter } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Section } from "@/components/layout/Section";
import { Spheres } from "@/components/market/Spheres";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { formatUsdShort } from "@/lib/format";
import { getBasket } from "@/services/catalog";
import type { RecurringBuy } from "@/types/portfolio";

// The web's Recurring buys: a heading with New, then each plan with its basket's logos and Pause / Resume.
export function RecurringBuys({ items }: { items: RecurringBuy[] }) {
  const router = useRouter();
  const toast = useToast();
  const [paused, setPaused] = useState<string[]>([]);
  return (
    <Section title="Recurring buys" action={{ label: "New", onPress: () => router.push("/baskets") }}>
      <GlassList radius="lg" className="mx-4">
        {items.map((plan) => {
          const basket = getBasket(plan.basketId);
          const name = basket?.name ?? plan.basketId;
          const off = paused.includes(plan.id);
          const toggle = () => {
            setPaused(off ? paused.filter((id) => id !== plan.id) : [...paused, plan.id]);
            toast({
              kind: "ok",
              title: off ? "Recurring buy resumed" : "Recurring buy paused",
              description: `${formatUsdShort(plan.amount)} ${plan.cadence} · ${name}`,
            });
          };
          return (
            <GlassRow
              key={plan.id}
              icon={basket ? <Spheres items={basket.allocation.slice(0, 3)} size={28} /> : "repeat"}
              title={`${formatUsdShort(plan.amount)} ${plan.cadence}`}
              detail={off ? "Paused" : `Next ${plan.nextBuy.replace(/^\w+, /, "")}`}
              href={`/basket/${plan.basketId}`}
              end={
                <Button size="sm" variant={off ? "primary" : "tertiary"} icon={off ? "play" : "pause"} onPress={toggle}>
                  {off ? "Resume" : "Pause"}
                </Button>
              }
            />
          );
        })}
      </GlassList>
    </Section>
  );
}
