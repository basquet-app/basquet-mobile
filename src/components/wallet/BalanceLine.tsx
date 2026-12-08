import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { ORDER_LIMIT, maxBuyAmount } from "@/lib/amount";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";

type BalanceLineProps = { balance: number; amount: number; adds?: boolean; /** Basket buys: how much more to deposit first (0 when there's enough); turns on the buy view. */ shortfall?: number };

// One line above the action. A basket buy shows what you can spend (the figure Max fills) and what's left after, or how much to add when it
// isn't enough; above the per-order limit the total cash is shown apart. Elsewhere it shows the cash balance and what it becomes.
export function BalanceLine({ balance, amount, adds, shortfall }: BalanceLineProps) {
  const buying = !adds && shortfall !== undefined;
  const short = buying ? (shortfall ?? 0) > 0 : !adds && amount > balance;
  const shown = buying ? maxBuyAmount(balance) : balance;
  return (
    <View className="flex-row items-center gap-3 px-1">
      <View className="size-9 items-center justify-center rounded-full border border-glass-line bg-glass-2">
        <Icon name="wallet" size={16} className={short ? "text-down" : "text-ink-2"} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-small text-ink-2">{buying ? "Available to spend" : "Basquet balance"}</Text>
        <Text className={cn("text-control font-semibold tabular-nums", short && "text-down")}>{formatUsd(shown)}</Text>
        {buying && balance > ORDER_LIMIT ? <Text className="text-small text-ink-3">{formatUsd(balance)} in your balance. Up to {formatUsd(ORDER_LIMIT)} per order.</Text> : null}
      </View>
      {short && buying ? (
        <View className="items-end">
          <Text className="text-small text-ink-3">To buy</Text>
          <Text className="text-control font-medium text-down tabular-nums">Add {formatUsd(shortfall ?? 0)}</Text>
        </View>
      ) : short ? null : (
        <View className="items-end">
          <Text className="text-small text-ink-3">After this</Text>
          <Text className="text-control font-medium text-ink-2 tabular-nums">{formatUsd(adds ? balance + amount : balance - amount)}</Text>
        </View>
      )}
    </View>
  );
}
