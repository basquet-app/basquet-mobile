import { useState } from "react";
import { View } from "react-native";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { FREQUENCIES, frequencyCta } from "@/constants/frequencies";
import type { PaymentMethod, PaymentMethodId } from "@/constants/payment-methods";
import { formatUsd, formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import type { Order } from "./useOrder";

type OrderFormProps = { basket: Basket; order: Order; side: "Buy" | "Sell"; balance: number };

// Figma Buy screen: amount, how often, when the next buy lands, what pays, and the action docked at the bottom. Sell keeps only the amount.
export function OrderForm({ basket, order, side, balance }: OrderFormProps) {
  const [source, setSource] = useState<PaymentMethodId>("balance");
  const stocks = basket.allocation.length;
  const sell = side === "Sell";
  const sources: PaymentMethod[] = [
    { id: "balance", title: "Basquet balance", detail: `${formatUsd(balance)} available`, icon: "wallet", cta: "" },
    { id: "apple-pay", title: "Apple Pay", detail: "Top up as you buy", cta: "" },
  ];
  const cta = sell ? `Sell ${formatUsdShort(order.value)}` : `Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim();
  return (
    <Screen
      header={<AppBar left={<BackButton />} title={`${side} ${basket.name}`} />}
      footer={
        <Dock>
          <Button
            size="lg"
            variant={sell ? "danger" : "primary"}
            disabled={order.invalid}
            onPress={order.submit}
            leading={source === "apple-pay" && !sell ? <BrandIcon name="apple" size={18} className="text-on-lime" /> : undefined}
          >
            {cta}
          </Button>
        </Dock>
      }
    >
      <View className="gap-5 px-4">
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
            <SegmentedControl block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
            {order.repeats ? <Text className="text-center text-small text-ink-2">Next buy Monday, Nov 10. Pause or cancel any time.</Text> : null}
            <PaymentMethodList methods={sources} value={source} onChange={setSource} />
          </>
        )}
      </View>
    </Screen>
  );
}
