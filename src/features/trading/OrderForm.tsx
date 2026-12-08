import { useRouter } from "expo-router";
import { View } from "react-native";
import { AmountInput } from "@/components/forms/AmountInput";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { Text } from "@/components/ui/Text";
import { CADENCE, FREQUENCIES, frequencyCta } from "@/constants/frequencies";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { buyShortfall, maxBuyAmount } from "@/lib/amount";
import { nextRun } from "@/lib/next-run";
import { shortDay } from "@/lib/time-ago";
import type { Basket } from "@/types/basket";
import { BalanceLine } from "@/components/wallet/BalanceLine";
import { OrderCosts } from "./OrderCosts";
import { OrderSplit } from "./OrderSplit";
import { StockSellRow } from "./StockSellRow";
import type { Order } from "./useOrder";

type OrderFormProps = { basket: Basket; order: Order; side: "Buy" | "Sell"; balance: number; cash: number; ticker?: string };

// Buy screen: amount, how often, what that amount buys stock by stock, what pays, and the action docked at the bottom. Sell keeps only the amount; with a ticker it sells that one stock.
export function OrderForm({ basket, order, side, balance, cash, ticker }: OrderFormProps) {
  const stocks = basket.allocation.length;
  const sell = side === "Sell";
  // Not enough for this amount, or for the basket's minimum: Deposit becomes the next step.
  const shortfall = sell ? 0 : buyShortfall(order.value, basket.minAmount, cash);
  const short = shortfall > 0;
  const router = useRouter();
  const cta = sell ? `Sell ${formatUsdShort(order.value)}` : `Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim();
  return (
    <Screen
      header={<AppBar left={<BackButton />} title={`${side} ${ticker ?? basket.name}`} />}
      footer={
        <Dock>
          {/* What pays sits right above the swipe, so the last thing you read before buying is the balance it comes from. */}
          <BalanceLine balance={cash} amount={order.value} adds={sell} shortfall={shortfall} />
          {/* Not enough to buy: the next step is adding money, so Deposit takes the swipe's place. */}
          {short ? (
            <Button size="lg" icon="deposit" onPress={() => router.push("/deposit")}>
              Deposit
            </Button>
          ) : (
            <SwipeButton tone={sell ? "danger" : "primary"} disabled={order.invalid} onConfirm={order.submit} label={`Swipe to ${cta.charAt(0).toLowerCase()}${cta.slice(1)}`} />
          )}
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <AmountInput
          value={order.amount}
          onChange={order.setAmount}
          side={side}
          neutral={sell}
          // Selling: only picks you can afford to sell, plus Max for the whole position, like Withdraw.
          quick={sell ? [5, 25, 100].filter((q) => q < balance) : [5, 25, 100, 250]}
          max={sell ? (balance > 0 ? balance : undefined) : maxBuyAmount(cash)}
          balance={balance}
          showAvailable={false}
          quietOverBalance={!sell}
          min={sell ? 0.01 : basket.minAmount}
          note={sell ? `You hold ${formatUsd(balance)}${ticker ? ` of ${ticker}` : ""}.${ticker ? "" : ` We sell all ${stocks} stocks by weight.`}` : undefined}
        />
        {sell ? null : (
          <>
            <SegmentedControl block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
            {order.repeats ? <Text className="text-center text-small text-ink-2">Next buy {shortDay(nextRun(CADENCE[order.frequency] ?? "weekly").toISOString())}. Pause or cancel any time.</Text> : null}
          </>
        )}
        {ticker ? <StockSellRow ticker={ticker} basketName={basket.name} amount={order.value} /> : <OrderSplit basket={basket} amount={order.value} sell={sell} />}
        <OrderCosts amount={order.value} sell={sell} />
      </View>
    </Screen>
  );
}
