import { useState } from "react";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { formatUsdShort } from "@/lib/format";
import { getBasket } from "@/services/catalog";
import type { RecurringBuy } from "@/types/portfolio";

// Figma recurring-buy card, with the web's Pause / Resume on each plan.
export function RecurringBuys({ items }: { items: RecurringBuy[] }) {
  const toast = useToast();
  const [paused, setPaused] = useState<string[]>([]);
  return (
    <GlassList className="mx-4">
      {items.map((plan) => {
        const name = getBasket(plan.basketId)?.name ?? plan.basketId;
        const off = paused.includes(plan.id);
        const toggle = () => {
          setPaused(off ? paused.filter((id) => id !== plan.id) : [...paused, plan.id]);
          toast({ kind: "ok", title: off ? "Recurring buy resumed" : "Recurring buy paused", description: `${formatUsdShort(plan.amount)} ${plan.cadence} · ${name}` });
        };
        return (
          <GlassRow
            key={plan.id}
            icon="repeat"
            title={`${formatUsdShort(plan.amount)} ${plan.cadence}`}
            detail={`${name} · ${off ? "Paused" : `Next buy ${plan.nextBuy.replace(/^\w+, /, "")}`}`}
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
  );
}
