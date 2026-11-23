import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { Rise } from "@/components/motion/Reveal";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { OrderSplit } from "@/features/trading/OrderSplit";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import { GiftReveal } from "./GiftReveal";

type ClaimReadyProps = {
  from: Person | null;
  amount: number;
  basketName: string;
  basket?: Basket;
  message: string | null;
  guest: boolean;
  busy: boolean;
  onClaim: () => void;
  onSignIn: () => void;
  onLater: () => void;
};

// A gift waiting for you: the gift card, the note, what it buys stock by stock, and Claim docked at the bottom.
export function ClaimReady({ from, amount, basketName, basket, message, guest, busy, onClaim, onSignIn, onLater }: ClaimReadyProps) {
  return (
    <Screen
      backdrop
      header={<AppBar left={<BackButton onPress={onLater} />} title="Your gift" />}
      footer={
        <Dock>
          <View className="flex-row gap-2.5">
            <Button size="lg" variant="tertiary" onPress={onLater} className="flex-1">
              Not now
            </Button>
            <Button size="lg" icon="gift" loading={busy} disabled={busy} onPress={guest ? onSignIn : onClaim} className="flex-1">
              {guest ? "Sign in to claim" : "Claim gift"}
            </Button>
          </View>
        </Dock>
      }
      className="gap-7"
    >
      <View className="px-4">
        <GiftReveal from={from} amount={amount} basketName={basketName} items={basket?.allocation.slice(0, 3)} message={message} />
      </View>
      {basket ? (
        <Rise step={2} className="gap-3 px-4">
          <OrderSplit basket={basket} amount={amount} payer={from?.handle} />
          <Text className="text-small text-ink-3">Real tokenized stocks, bought for you in your own wallet when you claim. No network fees, nothing to pay.</Text>
        </Rise>
      ) : null}
    </Screen>
  );
}
