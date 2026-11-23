import * as Clipboard from "expo-clipboard";
import { Pressable, Share, View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { QrCode } from "@/components/ui/QrCode";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { useWalletAddress } from "@/services/session";

const TAGS = ["USDC", "Base network"];

// Your address to send USDC to: what to send and on which network, the QR, the full address on one line (so it can be checked
// against what the exchange shows), and Copy as the one main action, with Share beside it.
export function UsdcAddress() {
  const wallet = useWalletAddress();
  const toast = useToast();
  if (!wallet) return <Text className="text-small text-ink-2">Your wallet is still being set up. Try again in a moment.</Text>;
  const copy = () => (tap(), Clipboard.setStringAsync(wallet), toast({ kind: "ok", title: "Address copied" }));
  return (
    <Glass className="items-center gap-4 p-5">
      <View className="w-full flex-row items-center justify-between">
        <Text className="text-small font-medium text-ink-2">Your address</Text>
        <View className="flex-row gap-1.5">
          {TAGS.map((tag) => (
            <View key={tag} className="rounded-full bg-glass-3 px-2.5 py-1">
              <Text className="text-caption font-medium">{tag}</Text>
            </View>
          ))}
        </View>
      </View>
      <QrCode value={wallet} size={164} label="Your Basquet wallet address as a QR code" />
      <Pressable accessibilityRole="button" accessibilityLabel="Copy address" onPress={copy} className="w-full active:opacity-70">
        <Text selectable numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.5} className="text-center text-lead font-semibold tracking-tight">
          {wallet}
        </Text>
      </Pressable>
      <View className="w-full flex-row gap-2.5">
        <Button size="lg" icon="copy" onPress={copy} className="flex-1">
          Copy address
        </Button>
        <Button size="lg" variant="tertiary" icon="share" label="Share address" onPress={() => Share.share({ message: wallet })} />
      </View>
    </Glass>
  );
}
