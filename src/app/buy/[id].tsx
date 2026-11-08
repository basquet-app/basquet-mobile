import { useLocalSearchParams, useRouter } from "expo-router";
import { OrderDone } from "@/features/trading/OrderDone";
import { OrderForm } from "@/features/trading/OrderForm";
import { OrderProcessing } from "@/features/trading/OrderProcessing";
import { useOrder } from "@/features/trading/useOrder";
import { getBasket } from "@/services/catalog";
import { getPortfolio, heldValue } from "@/services/portfolio";

// Buy or sell one basket (?side=sell): the order screen, then processing, then the result, on one pushed page.
export default function OrderScreen() {
  const router = useRouter();
  const { id, side: param } = useLocalSearchParams<{ id: string; side?: string }>();
  const basket = getBasket(id);
  const side = param === "sell" ? "Sell" : "Buy";
  const balance = side === "Sell" ? (heldValue(id) ?? 0) : getPortfolio().balance;
  const order = useOrder({ balance, minAmount: basket?.minAmount ?? 1 });
  if (!basket) return null;
  const close = () => router.back();

  if (order.step === "processing")
    return <OrderProcessing side={side} basketName={basket.name} amount={order.value} stocks={basket.allocation.length} onClose={close} />;
  if (order.step === "done") return <OrderDone side={side} basket={basket} amount={order.value} repeats={order.repeats} onClose={close} />;
  return <OrderForm basket={basket} order={order} side={side} balance={balance} />;
}
