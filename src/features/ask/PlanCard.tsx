import { useState } from "react";
import { View } from "react-native";
import { useDialog } from "@/components/dialogs/dialog-context";
import { DetailRows } from "@/components/dialogs/DetailRows";
import { Spheres } from "@/components/market/Spheres";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { GasFree } from "@/components/ui/GasFree";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { formatUsdShort } from "@/lib/format";
import { success } from "@/lib/haptics";
import { useBasket } from "@/services/catalog";
import { useStartRecurring } from "@/services/orders";
import type { AskPlan } from "@/types/ask";

const CADENCE = { weekly: "every week", monthly: "every month" };

// A recurring buy Ask drafted because you asked; confirm it in the app's dialog and it's set up for real.
export function PlanCard({ plan }: { plan: AskPlan }) {
  const toast = useToast();
  const dialog = useDialog();
  const [started, setStarted] = useState(false);
  const basket = useBasket(plan.basketId);
  const startRecurring = useStartRecurring();
  const allowed = useTradeGuard();
  if (!basket) return null;
  const title = `${formatUsdShort(plan.amount)} ${CADENCE[plan.cadence]}`;

  const start = () =>
    startRecurring(plan)
      .then(() => {
        success();
        setStarted(true);
      })
      .catch((e: Error) => toast({ kind: "err", title: "Couldn’t start the recurring buy", description: e.message }));
  const review = () =>
    allowed() &&
    dialog({
      title: `Start ${title}?`,
      message: `Into ${basket.name}. Paid from your balance, with no network fees. Pause or cancel any time in Portfolio.`,
      buttons: [
        { text: "Start recurring buy", onPress: start },
        { text: "Cancel", style: "cancel" },
      ],
    });

  return (
    <View className="gap-4 rounded-md bg-surface-2 p-4">
      <View className="flex-row items-center gap-3">
        <Spheres items={basket.allocation.slice(0, 3)} size={28} />
        <View className="flex-1">
          <Text className="font-semibold">{title}</Text>
          <Text className="text-small text-ink-2">into {basket.name}</Text>
        </View>
      </View>
      {started ? (
        <View className="flex-row items-center gap-2">
          <Icon name="check" size={16} className="text-up" strokeWidth={2} />
          <Text className="text-small font-semibold text-up">Started. Manage it in Portfolio.</Text>
        </View>
      ) : (
        <>
          <DetailRows rows={[{ label: "Basket", value: basket.name }, { label: "How often", value: CADENCE[plan.cadence] }, { label: "Pays from", value: "Basquet balance" }, { label: "Network fee", value: <GasFree /> }]} />
          <Button size="sm" onPress={review} className="self-start">
            Review recurring buy
          </Button>
        </>
      )}
    </View>
  );
}
