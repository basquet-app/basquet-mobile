import { useState } from "react";
import { Alert, View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { AskPlan } from "@/data/ask";
import { formatUsdShort } from "@/lib/format";
import { success } from "@/lib/haptics";
import { useBasket } from "@/services/catalog";
import { DetailRows } from "@/components/dialogs/DetailRows";
import { GasFree } from "@/components/ui/GasFree";

// A recurring buy Ask drafted because you asked; confirm it with a native alert, then pause or resume.
export function PlanCard({ plan }: { plan: AskPlan }) {
  const [state, setState] = useState<"draft" | "live" | "paused">("draft");
  const basket = useBasket(plan.basketId);
  if (!basket) return null;
  const title = `${formatUsdShort(plan.amount)} ${plan.cadence}`;

  const review = () =>
    Alert.alert(`Start ${title}?`, `Into ${basket.name}, first buy ${plan.firstBuy}. Paid from your balance, gas-free.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Start plan",
        onPress: () => {
          success();
          setState("live");
        },
      },
    ]);

  return (
    <View className="gap-4 rounded-md bg-surface-2 p-4">
      <View className="flex-row items-center gap-3">
        <Spheres items={basket.allocation.slice(0, 3)} size={28} />
        <View className="flex-1">
          <Text className="font-semibold">{title}</Text>
          <Text className="text-small text-ink-2">into {basket.name}</Text>
        </View>
      </View>
      {state === "draft" ? (
        <>
          <DetailRows rows={[{ label: "Basket", value: basket.name }, { label: "First buy", value: plan.firstBuy }, { label: "Pays from", value: "Basquet balance" }, { label: "Network fee", value: <GasFree /> }]} />
          <Button size="sm" onPress={review} className="self-start">
            Review plan
          </Button>
        </>
      ) : (
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            {state === "live" ? <Icon name="check" size={16} className="text-up" strokeWidth={2} /> : null}
            <Text className={state === "live" ? "text-small font-semibold text-up" : "text-small font-semibold text-ink-2"}>
              {state === "live" ? `Started. First buy ${plan.firstBuy}.` : "Paused."}
            </Text>
          </View>
          <Button size="sm" variant="secondary" onPress={() => setState(state === "live" ? "paused" : "live")}>
            {state === "live" ? "Pause" : "Resume"}
          </Button>
        </View>
      )}
    </View>
  );
}
