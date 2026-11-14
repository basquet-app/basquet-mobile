import { useGoBack } from "@/hooks/useGoBack";
import { guestGated } from "@/features/auth/guest";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import * as WebBrowser from "expo-web-browser";
import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { StatusView } from "@/components/dialogs/StatusView";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { Button } from "@/components/ui/Button";
import { PAYMENT_METHODS, type PaymentMethodId } from "@/constants/payment-methods";
import { APP_ENV } from "@/constants/env";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { track } from "@/lib/observability/analytics";
import { onrampUrl, useCardLimit } from "@/services/onramp";
import { UsdcAddress } from "@/features/wallet/UsdcAddress";
import { depositPicks, startingAmount } from "@/lib/deposit-amounts";
import { useDevDeposit } from "@/services/orders";

const MIN_DEPOSIT = 5;

// Figma Add funds: amount and method with the action docked, then added, on the way, or declined.
// Pays through Coinbase Onramp in an in-app browser; without on-ramp keys it credits test USDC through dev funding (refused in production).
function DepositSheet() {
  const goBack = useGoBack();
  const [step, setStep] = useState<"amount" | "paying" | "done" | "sent" | "failed">("amount");
  const client = useQueryClient();
  const maxUsd = useCardLimit();
  // Untouched, the amount follows the card limit once it is known; typed or picked, it is yours.
  const [picked, setAmount] = useState<string | null>(null);
  const amount = picked ?? startingAmount(maxUsd);
  const [methodId, setMethodId] = useState<PaymentMethodId>("apple-pay");
  const method = PAYMENT_METHODS.find((m) => m.id === methodId) ?? PAYMENT_METHODS[0];
  const value = parseFloat(amount) || 0;
  const overLimit = maxUsd !== null && value > maxUsd;
  const deposit = useDevDeposit();
  const [reason, setReason] = useState<string | undefined>();

  async function pay() {
    setStep("paying");
    try {
      track("deposit_started", { amount: value });
      const url = await onrampUrl(value);
      if (!url) {
        // No on-ramp configured: test funds stand in everywhere except production, where that would only be a false "added".
        if (APP_ENV === "production") throw new Error("Adding funds isn’t available yet. Try again soon.");
        await deposit(value);
        track("deposit_completed", { amount: value, test: true });
        return setStep("done");
      }
      await WebBrowser.openBrowserAsync(url);
      client.invalidateQueries({ queryKey: ["portfolio"] });
      client.invalidateQueries({ queryKey: ["me"] });
      setStep("sent");
    } catch (e) {
      track("deposit_failed", { amount: value });
      setReason(e instanceof Error ? e.message : undefined);
      setStep("failed");
    }
  }

  if (step === "done")
    return (
      <StatusView
        kind="ok"
        icon="check"
        title={`${formatUsd(value)} added`}
        description="It’s ready to buy any basket."
        details={[{ label: "Paid with", value: method.title }, { label: "Fee", value: "$0.00" }]}
        actions={<Button size="lg" onPress={goBack}>Done</Button>}
      />
    );
  if (step === "sent")
    return (
      <StatusView
        kind="info"
        icon="arrow-down-left"
        title="Funds on the way"
        description="If you finished paying with Coinbase, your USDC shows in your balance within a few minutes."
        actions={<Button size="lg" onPress={goBack}>Done</Button>}
      />
    );
  if (step === "failed")
    return (
      <StatusView
        kind="err"
        icon="alert"
        title="Couldn’t add funds"
        description={reason ?? `${formatUsd(value)} wasn’t added. Nothing was charged. Try again in a moment.`}
        actions={<Button size="lg" onPress={() => setStep("amount")}>Try again</Button>}
      />
    );
  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Add funds" />}
      footer={
        methodId === "usdc" ? undefined : (
          <Dock>
            <SwipeButton loading={step === "paying"} disabled={value < MIN_DEPOSIT || overLimit} onConfirm={pay} label={`Swipe to add ${formatUsdShort(value)}`} />
          </Dock>
        )
      }
    >
      <View className="gap-5 px-4">
        <AmountInput
          value={amount}
          onChange={setAmount}
          quick={depositPicks(maxUsd)}
          min={MIN_DEPOSIT}
          note={overLimit ? `Card purchases are up to ${formatUsdShort(maxUsd)} each for now. For more, pay in USDC.` : "Arrives as USDC on Base, usually within a few minutes."}
        />
        <PaymentMethodList value={methodId} onChange={setMethodId} />
        {methodId === "usdc" ? <UsdcAddress /> : null}
      </View>
    </Screen>
  );
}

export default guestGated(DepositSheet);
