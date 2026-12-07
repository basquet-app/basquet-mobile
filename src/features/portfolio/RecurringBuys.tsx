import { EmptyState } from "@/components/ui/EmptyState";
import { useRouter } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Section } from "@/components/layout/Section";
import { Spheres } from "@/components/market/Spheres";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { formatUsdShort } from "@/lib/format";
import { useBaskets } from "@/services/catalog";
import { useSetRecurringPaused } from "@/services/orders";
import type { RecurringBuy } from "@/types/portfolio";

// The web's Recurring buys: a heading with New, then each plan with its basket's logos and an icon to pause or resume.
export function RecurringBuys({ items }: { items: RecurringBuy[] }) {
  const router = useRouter();
  const toast = useToast();
  const baskets = useBaskets();
  const setRecurringPaused = useSetRecurringPaused();
  return (
    <Section title="Recurring buys" action={{ label: "New", onPress: () => router.push("/baskets") }}>
      {items.length ? (
        <GlassList radius="lg" className="mx-4">
          {items.map((plan) => {
            const basket = baskets.find((b) => b.id === plan.basketId);
            const name = basket?.name ?? plan.basketId;
            const off = Boolean(plan.paused);
            const toggle = () => {
              setRecurringPaused(plan.id, !off)
                .then(() => toast({ kind: "ok", title: off ? "Recurring buy resumed" : "Recurring buy paused", description: `${formatUsdShort(plan.amount)} ${plan.cadence} · ${name}` }))
                .catch(() => toast({ kind: "err", title: "Couldn’t change this recurring buy" }));
            };
            return (
              <GlassRow
                key={plan.id}
                icon={basket ? <Spheres items={basket.allocation.slice(0, 3)} size={28} /> : "repeat"}
                title={`${formatUsdShort(plan.amount)} ${plan.cadence}`}
                detail={off ? "Paused" : `Next ${plan.nextBuy.replace(/^\w+, /, "")}`}
                href={`/basket/${plan.basketId}`}
                end={
                  <Button size="sm" variant={off ? "primary" : "tertiary"} icon={off ? "play" : "pause"} label={off ? "Resume" : "Pause"} onPress={toggle} />
                }
              />
            );
          })}
        </GlassList>
      ) : (
        <EmptyState size="card" icon="repeat" title="No recurring buys" line="Buy a basket every week or month, from $5. Pause or stop any time." action={{ label: "Pick a basket", onPress: () => router.push("/baskets") }} />
      )}
    </Section>
  );
}
