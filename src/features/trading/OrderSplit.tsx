import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { StockIcon } from "@/components/market/StockIcon";
import { Text } from "@/components/ui/Text";
import { creatorFeeOf, feePercent, formatFee } from "@/lib/creator-fee";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { useStocks } from "@/services/catalog";
import { useMe } from "@/services/session";
import type { Basket } from "@/types/basket";

// About how many shares a dollar amount buys at today's price; empty until the price loads.
const estShares = (dollars: number, price?: number) => (price && dollars > 0 ? ` · ≈${(dollars / price).toFixed(4)} sh` : "");

// What the amount turns into: each stock, its weight and its dollars, so the order reads as this basket and not just a number.
// A buy of someone else's basket ends with the maker's fee, which comes out of the same amount.
// payer: a gift's sender, who pays for this buy; no fee when they made the basket.
export function OrderSplit({ basket, amount, sell, payer }: { basket: Basket; amount: number; sell?: boolean; payer?: string | null }) {
  const stocks = useStocks();
  const handle = useMe()?.handle;
  const fee = sell ? null : creatorFeeOf(basket, handle, amount, payer);
  const invested = amount - (fee?.amount ?? 0);
  return (
    <View className="gap-3">
      <Text className="text-small font-medium text-ink-2">
        {sell ? "You sell" : "Your"} {formatUsdShort(amount)} {sell ? "across" : "buys"}
      </Text>
      <Glass className="px-4">
        {basket.allocation.map((a, i) => (
          <View key={a.label} className={i ? "flex-row items-center gap-3 border-t border-glass-line py-3" : "flex-row items-center gap-3 py-3"}>
            <StockIcon ticker={a.label} color={a.color} size={36} />
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-control font-semibold">
                {stocks[a.label]?.name ?? a.label}
              </Text>
              <Text className="text-small tabular-nums text-ink-3">
                {a.label} · {Math.round(a.weight)}%{estShares((invested * a.weight) / 100, stocks[a.label]?.price)}
              </Text>
            </View>
            <Text className="text-control font-semibold tabular-nums">{formatUsd((invested * a.weight) / 100)}</Text>
          </View>
        ))}
        {fee ? (
          <View className="flex-row items-center gap-3 border-t border-glass-line py-3">
            <View className="min-w-0 flex-1">
              <Text className="text-control font-semibold">Creator fee</Text>
              <Text numberOfLines={1} className="text-small text-ink-3">
                {feePercent(fee.bps)} to @{fee.handle}
              </Text>
            </View>
            <Text className="text-control font-semibold tabular-nums">{formatFee(fee.amount)}</Text>
          </View>
        ) : null}
      </Glass>
    </View>
  );
}
