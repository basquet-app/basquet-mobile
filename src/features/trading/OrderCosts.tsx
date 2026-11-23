import { View } from "react-native";
import { DetailRows } from "@/components/dialogs/DetailRows";
import { Text } from "@/components/ui/Text";
import { NO_NETWORK_FEE, PRICE_LIMIT_NOTE } from "@/constants/order-copy";
import { formatUsd } from "@/lib/format";

// What the order costs before you swipe: the network fee, the total, and how the price is set.
export function OrderCosts({ amount, sell }: { amount: number; sell?: boolean }) {
  return (
    <View className="gap-2.5">
      <DetailRows
        rows={[
          { label: "Network fee", value: NO_NETWORK_FEE },
          { label: sell ? "You get about" : "Total", value: <Text className="text-control font-semibold tabular-nums">{formatUsd(amount)}</Text> },
        ]}
      />
      <Text className="px-2 text-center text-caption text-ink-3">{PRICE_LIMIT_NOTE}</Text>
    </View>
  );
}
