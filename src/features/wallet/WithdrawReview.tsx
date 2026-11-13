import { View } from "react-native";
import { DetailRows } from "@/components/dialogs/DetailRows";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { GasFree } from "@/components/ui/GasFree";
import { Icon } from "@/components/ui/Icon";
import { Money } from "@/components/ui/Money";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { Text } from "@/components/ui/Text";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { AddressCard } from "./AddressCard";

type WithdrawReviewProps = { amount: number; address: string; balanceAfter: number; sending: boolean; onBack: () => void; onSend: () => void };

// The last look before money leaves: the amount, who it goes to, what it costs, and what will be left. Swiping is the confirmation, as on Buy.
export function WithdrawReview({ amount, address, balanceAfter, sending, onBack, onSend }: WithdrawReviewProps) {
  return (
    <Screen
      header={<AppBar left={<BackButton onPress={sending ? () => undefined : onBack} />} title="Review" />}
      footer={
        <Dock>
          <SwipeButton loading={sending} onConfirm={onSend} label={`Swipe to send ${formatUsdShort(amount)}`} />
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <View className="items-center gap-2 pt-4 pb-2">
          <Text className="text-small font-medium text-ink-2">You’re sending</Text>
          <Money value={amount} />
          <Text className="text-small text-ink-2">USDC on Base</Text>
        </View>
        <AddressCard address={address} />
        <DetailRows
          rows={[
            { label: "Network", value: "Base" },
            { label: "Fee", value: <GasFree /> },
            { label: "Balance after", value: formatUsd(balanceAfter) },
          ]}
        />
        <View className="flex-row items-start gap-2 px-1">
          <Icon name="alert" size={16} className="mt-0.5 text-ink-2" />
          <Text className="flex-1 text-small text-ink-2">Check the address. A send can’t be undone, and USDC sent to the wrong address can’t be recovered.</Text>
        </View>
      </View>
    </Screen>
  );
}
