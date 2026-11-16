import * as Clipboard from "expo-clipboard";
import { Pressable, Share, View } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { QrCode } from "@/components/ui/QrCode";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { useWalletAddress } from "@/services/session";

const TOKEN_AND_NETWORK = [
  ["Token", "USDC"],
  ["Network", "Base"],
];

// Paying in USDC means sending it here from any wallet or exchange: the token and network up top, the QR, the full address on
// one line, and the warning about other tokens and networks.
export function UsdcAddress() {
  const wallet = useWalletAddress();
  const toast = useToast();
  if (!wallet) return <Text className="text-small text-ink-2">Your wallet is still being set up. Try again in a moment.</Text>;
  const copy = () => (tap(), Clipboard.setStringAsync(wallet), toast({ kind: "ok", title: "Address copied" }));
  return (
    <View className="gap-4">
      <View className="flex-row gap-2">
        {TOKEN_AND_NETWORK.map(([label, value]) => (
          <View key={label} className="flex-1 gap-0.5 rounded-md border border-glass-line bg-glass-2 px-4 py-3">
            <Text className="text-small text-ink-2">{label}</Text>
            <Text className="text-lead font-semibold">{value}</Text>
          </View>
        ))}
      </View>
      <View className="items-center gap-4 rounded-lg border border-glass-line bg-glass-2 p-5">
        <QrCode value={wallet} label="Your Basquet wallet address as a QR code" />
        <Pressable accessibilityRole="button" accessibilityLabel="Copy address" onPress={copy} className="w-full gap-1.5 rounded-md bg-glass-3 px-4 py-3 active:opacity-80">
          {/* The whole address on one line, shrunk to fit the width, so it can be checked against what the exchange shows. */}
          <Text selectable numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} className="text-center font-mono text-control font-semibold">
            {wallet}
          </Text>
        </Pressable>
        <View className="w-full flex-row gap-2.5">
          <Button variant="tertiary" size="lg" icon="share" onPress={() => Share.share({ message: wallet })} className="flex-1">
            Share
          </Button>
          <Button size="lg" icon="copy" onPress={copy} className="flex-1">
            Copy
          </Button>
        </View>
      </View>
      <View className="flex-row gap-3 rounded-md bg-down-soft px-4 py-3">
        <Icon name="alert" size={18} className="text-down" />
        <Text className="min-w-0 flex-1 text-small text-ink-2">Send only USDC on Base. Other tokens, or USDC on other networks, can be lost.</Text>
      </View>
    </View>
  );
}
