import { View } from "react-native";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { Text } from "@/components/ui/Text";
import { CADENCE, FREQUENCIES, frequencyCta } from "@/constants/frequencies";
import type { PaymentMethod } from "@/constants/payment-methods";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { nextRun } from "@/lib/next-run";
import { shortDay } from "@/lib/time-ago";
import type { Basket } from "@/types/basket";
import type { Order } from "./useOrder";

type OrderFormProps = { basket: Basket; order: Order; side: "Buy" | "Sell"; balance: number; ticker?: string };

// Figma Buy screen: amount, how often, when the next buy lands, what pays, and the action docked at the bottom. Sell keeps only the amount; with a ticker it sells that one stock.
export function OrderForm({ basket, order, side, balance, ticker }: OrderFormProps) {
  const stocks = basket.allocation.length;
  const sell = side === "Sell";
  const sources: PaymentMethod[] = [{ id: "balance", title: "Basquet balance", detail: `${formatUsd(balance)} available`, icon: "wallet", cta: "" }];
  const cta = sell ? `Sell ${formatUsdShort(order.value)}` : `Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim();
  return (
    <Screen
      header={<AppBar left={<BackButton />} title={`${side} ${ticker ?? basket.name}`} />}
      footer={
        <Dock>
          {/* What pays sits right above the swipe, so the last thing you read before buying is the balance it comes from. */}
          {sell ? null : <PaymentMethodList methods={sources} value="balance" onChange={() => undefined} />}
          <SwipeButton tone={sell ? "danger" : "primary"} disabled={order.invalid} onConfirm={order.submit} label={`Swipe to ${cta.charAt(0).toLowerCase()}${cta.slice(1)}`} />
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
          max={sell && balance > 0 ? balance : undefined}
          balance={balance}
          showAvailable={sell}
          min={basket.minAmount}
          note={ticker ? `About ${formatUsd(balance)} of ${ticker} in ${basket.name}. No network fees. The rest of the basket stays.` : sell ? `You hold ${formatUsd(balance)}. We sell all ${stocks} stocks by weight, with no network fees.` : undefined}
        />
        {sell ? null : (
          <>
            <SegmentedControl block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
            {order.repeats ? <Text className="text-center text-small text-ink-2">Next buy {shortDay(nextRun(CADENCE[order.frequency] ?? "weekly").toISOString())}. Pause or cancel any time.</Text> : null}
          </>
        )}
      </View>
    </Screen>
  );
}
