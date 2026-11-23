import { useGoBack } from "@/hooks/useGoBack";
import { guestGated } from "@/features/auth/guest";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { NotEligible } from "@/features/eligibility/NotEligible";
import { OrderDone } from "@/features/trading/OrderDone";
import { OrderForm } from "@/features/trading/OrderForm";
import { OrderProcessing } from "@/features/trading/OrderProcessing";
import { TurnOnTrading } from "@/features/trading/TurnOnTrading";
import { useOrder } from "@/features/trading/useOrder";
import { creatorFeeBpsFor } from "@/lib/creator-fee";
import { useBasket } from "@/services/catalog";
import { useMe } from "@/services/session";
import { useEligible } from "@/services/eligibility";
import { useHeldValue, usePortfolio } from "@/services/portfolio";
import { useTradingOff } from "@/services/trading-on";

// Buy or sell one basket (?side=sell, ?amount=5 prefills, ?ticker=NVDA sells one stock): the order screen, then processing while the backend fills it, then the result.
function OrderScreen() {
  const goBack = useGoBack();
  const { id, side: param, amount, ticker } = useLocalSearchParams<{ id: string; side?: string; amount?: string; ticker?: string }>();
  const basket = useBasket(id);
  const side = param === "sell" ? "Sell" : "Buy";
  // One stock's share of the position, by its target weight, rounded down to the cent.
  const weight = ticker ? (basket?.allocation.find((a) => a.label === ticker)?.weight ?? 0) / 100 : 1;
  const held = Math.floor((useHeldValue(id) ?? 0) * weight * 100) / 100;
  const cash = usePortfolio().balance;
  const balance = side === "Sell" ? held : cash;
  const handle = useMe()?.handle;
  const creatorFeeBps = basket ? creatorFeeBpsFor(basket, handle) : 0;
  const order = useOrder({ basketId: id, side, balance, minAmount: basket?.minAmount ?? 1, initialAmount: amount, ticker, creatorFeeBps });
  const eligible = useEligible();
  const tradingOff = useTradingOff();
  // One-off trades are signed on the phone. Only a recurring buy, which runs while the app is closed, needs Basquet's key:
  // asked when Buy is tapped with a repeat chosen, then back to the form to tap Buy again.
  const [asking, setAsking] = useState(false);
  if (!basket) return null;
  const close = goBack;
  if (!eligible) return <NotEligible onClose={close} />;
  if (asking && tradingOff) return <TurnOnTrading onClose={() => setAsking(false)} />;
  const submit = async () => (tradingOff && order.repeats ? setAsking(true) : order.submit());

  if (order.step === "processing")
    return <OrderProcessing side={side} basketName={ticker ? `${ticker} from ${basket.name}` : basket.name} amount={order.value} tickers={ticker ? [ticker] : basket.allocation.map((a) => a.label)} order={order.live} onClose={close} onShown={order.showResult} />;
  if (order.step === "failed")
    return (
      <StatusView
        kind="err"
        icon="exclaim"
        title={"Your order didn’t go through"}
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
  if (order.step === "pending")
    return (
      <StatusView
        kind="ok"
        icon="repeat"
        title={`Still ${side === "Sell" ? "selling" : "buying"} ${ticker ?? basket.name}`}
        description="This is taking longer than usual. It will show in Portfolio when it’s done, and we’ll let you know. You don’t need to try again."
        actions={
          <Button size="lg" onPress={close}>
            Done
          </Button>
        }
      />
    );
  if (order.step === "done") return <OrderDone side={side} basket={basket} ticker={ticker} amount={order.value} repeats={order.repeats} order={order.result} onClose={close} />;
  return <OrderForm basket={basket} order={{ ...order, submit }} side={side} balance={balance} cash={cash} ticker={ticker} />;
}

export default guestGated(OrderScreen);
