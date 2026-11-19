import { base } from "@privy-io/chains";
import { Platform, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useFundWallet } from "@/lib/privy";
import { useWalletAddress } from "@/services/session";

const WALLET_PAY = Platform.OS === "ios" ? "Apple Pay" : "Google Pay";
// MoonPay's minimum is about 16.44 USDC (seen from the UAE), so the sheet opens above it rather than on an error.
const START_AMOUNT = "20";

// Buy USDC on Base with a card or the phone's wallet pay, through the onramps enabled in the Privy Dashboard (Stripe,
// MoonPay). Privy's sheet picks a provider that serves the person's country and shows Apple or Google Pay where the phone has it.
export function CardFunding() {
  const wallet = useWalletAddress();
  const { fundWallet } = useFundWallet();
  if (!wallet) return null;
  // Closing the sheet rejects too, so there's nothing to report; the balance check on this screen picks up the deposit.
  const open = () => fundWallet({ address: wallet, chain: base, asset: "USDC", amount: START_AMOUNT, defaultPaymentMethod: "card" }).catch(() => undefined);
  return (
    <View className="gap-2">
      <Button size="lg" icon="card" onPress={open}>
        {`Buy with card or ${WALLET_PAY}`}
      </Button>
      <Text className="text-center text-small text-ink-3">From about $20, paid through MoonPay or Stripe, who may ask to verify you. Not in every country yet.</Text>
    </View>
  );
}
