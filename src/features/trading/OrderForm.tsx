import { useState } from "react";
import { SheetBody } from "@/components/dialogs/SheetBody";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { FREQUENCIES, frequencyCta } from "@/constants/frequencies";
import type { PaymentMethod, PaymentMethodId } from "@/constants/payment-methods";
import { formatUsd, formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import type { Order } from "./useOrder";

type OrderFormProps = { basket: Basket; order: Order; side: "Buy" | "Sell"; balance: number };

// The web buy sheet (amount, frequency, pay with) and sell sheet (amount only, in red).
export function OrderForm({ basket, order, side, balance }: OrderFormProps) {
  const [source, setSource] = useState<PaymentMethodId>("balance");
  const stocks = basket.allocation.length;
  const sell = side === "Sell";
  const sources: PaymentMethod[] = [
    { id: "balance", title: "Basquet balance", detail: `${formatUsd(balance)} available`, icon: "wallet", cta: "" },
    { id: "apple-pay", title: "Apple Pay", detail: "Top up as you buy", cta: "" },
  ];
  return (
    <SheetBody>
      <Text className="self-start text-status font-semibold">
        {side} {basket.name}
      </Text>
      <AmountInput
        value={order.amount}
        onChange={order.setAmount}
        side={side}
        neutral={sell}
        quick={sell ? [25, 100, 500] : [5, 25, 100, 250]}
        balance={balance}
        min={basket.minAmount}
        note={sell ? `You hold ${formatUsd(balance)}. Gas-free, sold across ${stocks} stocks by weight.` : `Gas-free. Spread across ${stocks} stocks by weight.`}
      />
      {sell ? null : (
        <>
          <SegmentedControl block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} className="w-full" />
          <PaymentMethodList methods={sources} value={source} onChange={setSource} />
        </>
      )}
      <Button
        size="lg"
        variant={sell ? "danger" : "primary"}
        disabled={order.invalid}
        onPress={order.submit}
        leading={source === "apple-pay" && !sell ? <BrandIcon name="apple" size={18} className="text-on-lime" /> : undefined}
        className="mt-2 w-full"
      >
        {sell ? `Sell ${formatUsdShort(order.value)}` : `Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim()}
      </Button>
    </SheetBody>
  );
}
