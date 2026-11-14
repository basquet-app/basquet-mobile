import { useGoBack } from "@/hooks/useGoBack";
import { View } from "react-native";
import { StatusView } from "@/components/dialogs/StatusView";
import { AmountInput } from "@/components/forms/AmountInput";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { guestGated } from "@/features/auth/guest";
import { AddressField } from "@/features/wallet/AddressField";
import { RecentWithdrawals } from "@/features/wallet/RecentWithdrawals";
import { MIN_WITHDRAWAL, useWithdrawForm } from "@/features/wallet/useWithdrawForm";
import { WithdrawReview } from "@/features/wallet/WithdrawReview";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { shortAddress } from "@/lib/identity";
import { usePortfolio } from "@/services/portfolio";

// Send USDC out of your Basquet wallet to any Base address: amount and address, a review you swipe to confirm, then the result.
function WithdrawScreen() {
  const goBack = useGoBack();
  const cash = usePortfolio().balance;
  const w = useWithdrawForm(cash);
  const amount = formatUsd(w.value);

  if (w.step === "sent" || w.step === "pending")
    return (
      <StatusView
        kind={w.step === "sent" ? "ok" : "info"}
        icon={w.step === "sent" ? "check" : "withdraw"}
        title={w.step === "sent" ? `${amount} sent` : `${amount} on its way`}
        description={w.step === "sent" ? "Your USDC has left your Basquet wallet." : "It’s taking longer than usual. We’ll notify you when it’s sent."}
        details={[
          { label: "To", value: shortAddress(w.address) },
          { label: "Network", value: "Base" },
          { label: "Fee", value: "$0.00" },
        ]}
        actions={<Button size="lg" onPress={goBack}>Done</Button>}
      />
    );
  if (w.step === "failed")
    return (
      <StatusView
        kind="err"
        icon="alert"
        title="Withdrawal didn’t go through"
        description={w.error ?? "Nothing was sent. Your money is still in your balance."}
        actions={<Button size="lg" onPress={() => w.setStep("form")}>Try again</Button>}
      />
    );
  if (w.step === "confirm" || w.step === "sending")
    return <WithdrawReview amount={w.value} address={w.address} balanceAfter={Math.max(cash - w.value, 0)} sending={w.step === "sending"} onBack={() => w.setStep("form")} onSend={w.send} />;
  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Withdraw" />}
      footer={
        <Dock>
          <Button size="lg" disabled={!w.ready} onPress={() => w.setStep("confirm")}>
            {w.ready ? `Review ${formatUsdShort(w.value)}` : "Review"}
          </Button>
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <AmountInput value={w.amount} onChange={w.setAmount} quick={[10, 50, 100].filter((q) => q <= cash)} max={cash >= MIN_WITHDRAWAL ? cash : undefined} balance={cash} min={MIN_WITHDRAWAL} neutral note={`${formatUsd(cash)} available · No network fees`} />
        <AddressField value={w.to} onChange={w.setTo} valid={!!w.address && !w.addressError} error={w.addressError} />
        <RecentWithdrawals onPick={w.setTo} />
      </View>
    </Screen>
  );
}

export default guestGated(WithdrawScreen);
