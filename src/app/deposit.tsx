import { guestGated } from "@/features/auth/guest";
import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Text } from "@/components/ui/Text";
import { UsdcAddress } from "@/features/wallet/UsdcAddress";
import { useWalletCheckWhileOpen } from "@/services/wallet-check";

// Deposit: send USDC on Base to your wallet. Card and Apple Pay are off until they can happen inside Basquet.
function DepositSheet() {
  useWalletCheckWhileOpen();
  return (
    <Screen header={<AppBar left={<BackButton />} title="Deposit" />}>
      <View className="gap-5 px-4">
        <Text className="text-ink-2">Send USDC from any wallet or exchange. It shows in your balance moments after it arrives.</Text>
        <UsdcAddress />
      </View>
    </Screen>
  );
}

export default guestGated(DepositSheet);
