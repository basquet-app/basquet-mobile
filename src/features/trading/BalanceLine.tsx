import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";

// The cash balance in one line above the action, and what it becomes: less after a buy (red when it isn't enough), more after a sell.
export function BalanceLine({ balance, amount, adds }: { balance: number; amount: number; adds?: boolean }) {
  const short = !adds && amount > balance;
  return (
    <View className="flex-row items-center gap-3 px-1">
      <View className="size-9 items-center justify-center rounded-full border border-glass-line bg-glass-2">
        <Icon name="wallet" size={16} className={short ? "text-down" : "text-ink-2"} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-small text-ink-2">Basquet balance</Text>
        <Text className={cn("text-control font-semibold tabular-nums", short && "text-down")}>{formatUsd(balance)}</Text>
      </View>
      {short ? null : (
        <View className="items-end">
          <Text className="text-small text-ink-3">After this</Text>
          <Text className="text-control font-medium text-ink-2 tabular-nums">{formatUsd(adds ? balance + amount : balance - amount)}</Text>
        </View>
      )}
    </View>
  );
}
