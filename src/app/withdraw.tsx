import { useRouter } from "expo-router";
import { View } from "react-native";
import { StatusView } from "@/components/dialogs/StatusView";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { guestGated } from "@/features/auth/guest";
import { useWithdrawForm } from "@/features/wallet/useWithdrawForm";
import { formatUsd } from "@/lib/format";
import { shortAddress } from "@/lib/identity";
import { usePortfolio } from "@/services/portfolio";

// Send USDC out of your Basquet wallet to any Base address. A send can't be undone, so the full address and amount are shown
// back for a second look before anything leaves.
function WithdrawScreen() {
  const router = useRouter();
  const cash = usePortfolio().balance;
  const w = useWithdrawForm(cash);
  const amount = formatUsd(w.value);
  const details = [
    { label: "Network", value: "Base" },
    { label: "Fee", value: "$0.00" },
  ];

  if (w.step === "sent" || w.step === "pending")
    return (
      <StatusView
        kind={w.step === "sent" ? "ok" : "info"}
        icon={w.step === "sent" ? "check" : "arrow-up"}
        title={w.step === "sent" ? `${amount} sent` : `${amount} on its way`}
        description={w.step === "sent" ? "Your USDC has left your Basquet wallet." : "It’s taking longer than usual. We’ll notify you when it’s sent."}
        details={[{ label: "To", value: shortAddress(w.address) }, ...details]}
        actions={<Button size="lg" onPress={() => router.back()}>Done</Button>}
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
    return (
      <StatusView
        kind="info"
        icon="arrow-up"
        title={`Send ${amount}?`}
        description="Check the address. USDC sent to the wrong address, or to one that isn’t on Base, can’t be recovered."
        details={details}
        actions={
          <>
            <Button size="lg" loading={w.step === "sending"} onPress={w.send}>{`Send ${amount}`}</Button>
            <Button size="lg" variant="tertiary" disabled={w.step === "sending"} onPress={() => w.setStep("form")}>Back</Button>
          </>
        }
      >
        <Text selectable className="w-full rounded-md bg-glass-2 px-4 py-3 text-small font-medium">{w.address}</Text>
      </StatusView>
    );
  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Withdraw" />}
      footer={
        <Dock>
          <Button size="lg" disabled={!w.ready} onPress={() => w.setStep("confirm")}>Continue</Button>
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <Text className="text-ink-2">Send USDC from your Basquet balance to any wallet or exchange on Base.</Text>
        <TextField label="To address" placeholder="0x…" value={w.to} onChangeText={w.setTo} autoCapitalize="none" autoCorrect={false} error={w.addressError} />
        <TextField label="Amount (USD)" placeholder="0.00" value={w.amount} onChangeText={w.setAmount} keyboardType="decimal-pad" error={w.amountError} hint={`${formatUsd(cash)} available`} />
        <Button variant="tertiary" size="sm" onPress={w.setMax} className="self-start">Use full balance</Button>
      </View>
    </Screen>
  );
}

export default guestGated(WithdrawScreen);
