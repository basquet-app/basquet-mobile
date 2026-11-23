import { guestGated } from "@/features/auth/guest";
import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Text } from "@/components/ui/Text";
import { CardFunding } from "@/features/wallet/CardFunding";
import { DepositBalance } from "@/features/wallet/DepositBalance";
import { DepositSteps } from "@/features/wallet/DepositSteps";
import { UsdcAddress } from "@/features/wallet/UsdcAddress";
import { useWalletCheckWhileOpen } from "@/services/wallet-check";

// Deposit: your balance (watched while you're here), your address to send USDC on Base to, how a transfer works, and buying
// USDC with a card or Apple Pay at the bottom for people who don't have any yet.
function DepositSheet() {
  useWalletCheckWhileOpen();
  return (
    <Screen header={<AppBar left={<BackButton />} title="Deposit" />}>
      <View className="gap-6 px-4 pb-6">
        <DepositBalance />
        <UsdcAddress />
        <DepositSteps />
        <View className="gap-2.5 border-t border-glass-line pt-5">
          <Text className="text-small text-ink-2">No USDC yet?</Text>
          <CardFunding />
        </View>
      </View>
    </Screen>
  );
}

export default guestGated(DepositSheet);
