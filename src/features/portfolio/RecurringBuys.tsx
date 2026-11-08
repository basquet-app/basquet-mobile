import { useState } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Section } from "@/components/layout/Section";
import { Spheres } from "@/components/market/Spheres";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { getBasket } from "@/services/catalog";
import type { RecurringBuy } from "@/types/portfolio";

// Your scheduled buys; each opens its basket and has its own Pause / Resume.
export function RecurringBuys({ items }: { items: RecurringBuy[] }) {
  const router = useRouter();
  const toast = useToast();
  const [paused, setPaused] = useState<string[]>([]);
  return (
    <Section title="Recurring buys" action={{ label: "New", onPress: () => router.push("/baskets") }}>
      {items.map((plan) => {
        const basket = getBasket(plan.basketId);
        const off = paused.includes(plan.id);
        const name = basket?.name ?? plan.basketId;
        const toggle = () => {
          setPaused(off ? paused.filter((id) => id !== plan.id) : [...paused, plan.id]);
          toast({ kind: "ok", title: off ? "Recurring buy resumed" : "Recurring buy paused", description: `${formatUsdShort(plan.amount)} ${plan.cadence} · ${name}` });
        };
        return (
          <Pressable key={plan.id} onPress={() => router.push(`/basket/${plan.basketId}`)} className="flex-row items-center gap-3 px-4 py-2.5 active:bg-glass">
            {basket ? <Spheres items={basket.allocation.slice(0, 3)} size={32} /> : null}
            <View className="min-w-0 flex-1">
              <Text className="font-semibold">
                {formatUsdShort(plan.amount)} {plan.cadence}
              </Text>
              <Text numberOfLines={1} className="text-small text-ink-2">
                {[name, off ? "Paused" : `Next ${plan.nextBuy}`, `${formatUsd(plan.amount * plan.buys)} invested`].join(" · ")}
              </Text>
            </View>
            <Button size="sm" variant={off ? "primary" : "tertiary"} icon={off ? "play" : "pause"} onPress={toggle} className="min-w-28">
              {off ? "Resume" : "Pause"}
            </Button>
          </Pressable>
        );
      })}
    </Section>
  );
}
