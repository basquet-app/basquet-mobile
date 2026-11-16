import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { shortAddress } from "@/lib/identity";

// Who the money goes to, for the last check before sending: the address on one line as 0x1234…abcd (the start and end people
// compare), with the network. The full address is still read out to screen readers.
export function AddressCard({ address }: { address: string }) {
  return (
    <View accessible accessibilityLabel={`To ${address} on Base`} className="flex-row items-center gap-3 rounded-md border border-glass-line bg-glass px-4 py-3">
      <View className="size-10 items-center justify-center rounded-full border border-glass-line bg-glass-2">
        <Icon name="wallet" />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-small text-ink-2">To</Text>
        <Text className="font-mono text-lead font-semibold">{shortAddress(address)}</Text>
      </View>
      <Tag tone="up" icon="check">
        Base
      </Tag>
    </View>
  );
}
