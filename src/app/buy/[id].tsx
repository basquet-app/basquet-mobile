import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { NotEligible } from "@/features/eligibility/NotEligible";
import { OrderDone } from "@/features/trading/OrderDone";
import { OrderForm } from "@/features/trading/OrderForm";
import { OrderProcessing } from "@/features/trading/OrderProcessing";
import { useOrder } from "@/features/trading/useOrder";
import { useBasket } from "@/services/catalog";
import { useEligible } from "@/services/eligibility";
import { useHeldValue, usePortfolio } from "@/services/portfolio";

// Buy or sell one basket (?side=sell, ?amount=5 prefills): the order screen, then processing while the backend fills it, then the result.
export default function OrderScreen() {
  const router = useRouter();
  const { id, side: param, amount } = useLocalSearchParams<{ id: string; side?: string; amount?: string }>();
  const basket = useBasket(id);
  const side = param === "sell" ? "Sell" : "Buy";
  const held = useHeldValue(id) ?? 0;
  const cash = usePortfolio().balance;
  const balance = side === "Sell" ? held : cash;
  const order = useOrder({ basketId: id, side, balance, minAmount: basket?.minAmount ?? 1, initialAmount: amount });
  const eligible = useEligible();
  if (!basket) return null;
  const close = () => router.back();
  if (!eligible) return <NotEligible onClose={close} />;

  if (order.step === "processing")
    return <OrderProcessing side={side} basketName={basket.name} amount={order.value} stocks={basket.allocation.length} onClose={close} />;
  if (order.step === "failed")
    return (
      <StatusView
        kind="err"
        icon="exclaim"
        title={`${side === "Sell" ? "Sell" : "Buy"} didn’t go through`}
        description={order.error ?? "Nothing was charged. Try again in a moment."}
        actions={
          <>
            <Button size="lg" onPress={order.retry}>
              Try again
            </Button>
            <Button size="lg" variant="tertiary" onPress={close}>
              Close
            </Button>
          </>
        }
      />
    );
  if (order.step === "done") return <OrderDone side={side} basket={basket} amount={order.value} repeats={order.repeats} orderId={order.result?.id} onClose={close} />;
  return <OrderForm basket={basket} order={order} side={side} balance={balance} />;
}
