import { useState } from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { StatusView } from "@/components/dialogs/StatusView";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { PAYMENT_METHODS, type PaymentMethodId } from "@/constants/payment-methods";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { requestDeposit } from "@/services/payments";

const MIN_DEPOSIT = 5;

// Figma Add funds: amount and method with the action docked, then added or declined.
export default function DepositSheet() {
  const router = useRouter();
  const [step, setStep] = useState<"amount" | "paying" | "done" | "failed">("amount");
  const [amount, setAmount] = useState("100");
  const [methodId, setMethodId] = useState<PaymentMethodId>("apple-pay");
  const method = PAYMENT_METHODS.find((m) => m.id === methodId) ?? PAYMENT_METHODS[0];
  const value = parseFloat(amount) || 0;

  async function pay() {
    setStep("paying");
    const { ok } = await requestDeposit(value);
    setStep(ok ? "done" : "failed");
  }

  if (step === "done")
    return (
      <StatusView
        kind="ok"
        icon="check"
        title={`${formatUsd(value)} added`}
        description="It’s ready to buy any basket."
        details={[{ label: "Paid with", value: method.title }, { label: "Fee", value: "$0.00" }]}
        actions={<Button size="lg" onPress={() => router.back()}>Done</Button>}
      />
    );
  if (step === "failed")
    return (
      <StatusView
        kind="err"
        icon="alert"
        title="Payment declined"
        description={`${method.title} didn’t approve ${formatUsd(value)}. Nothing was charged. Try a smaller amount or another method.`}
        actions={<Button size="lg" onPress={() => setStep("amount")}>Try again</Button>}
      />
    );
  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Add funds" />}
      footer={
        <Dock>
          <Button
            size="lg"
            loading={step === "paying"}
            disabled={value < MIN_DEPOSIT}
            onPress={pay}
            leading={methodId === "apple-pay" ? <BrandIcon name="apple" size={18} className="text-on-lime" /> : undefined}
          >
            {`Add ${formatUsdShort(value)} ${method.cta}`}
          </Button>
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <AmountInput value={amount} onChange={setAmount} quick={[25, 100, 250, 500]} min={MIN_DEPOSIT} note="Arrives instantly as USDC on Base." />
        <PaymentMethodList value={methodId} onChange={setMethodId} />
      </View>
    </Screen>
  );
}
