import * as Clipboard from "expo-clipboard";
import { View } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { QrCode } from "@/components/ui/QrCode";
import { Text } from "@/components/ui/Text";
import { useWalletAddress } from "@/services/session";

// Paying in USDC means sending it here from any wallet or exchange, so the choice shows the address instead of a checkout.
export function UsdcAddress() {
  const wallet = useWalletAddress();
  const toast = useToast();
  if (!wallet) return <Text className="text-small text-ink-2">Your wallet is still being set up. Try again in a moment.</Text>;
  return (
    <View className="gap-3 rounded-md border border-glass-line bg-glass-2 p-4">
      <View className="items-center py-1">
        <QrCode value={wallet} label="Your Basquet wallet address as a QR code" />
      </View>
      <Text className="text-small text-ink-2">Send only USDC on Base to this address. Other tokens, or USDC on other networks, can be lost.</Text>
      <Text selectable className="font-mono text-small text-ink">{wallet}</Text>
      <Button variant="secondary" size="lg" icon="copy" onPress={() => (Clipboard.setStringAsync(wallet), toast({ kind: "ok", title: "Wallet address copied" }))}>
        Copy address
      </Button>
    </View>
  );
}
