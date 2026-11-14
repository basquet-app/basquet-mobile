import { Alert } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { useRebalanceAll } from "@/services/orders";

// Rebalance places one order per basket, so it asks first; the result is said once the orders are in, not before.
export function useRebalance(basketIds: string[]) {
  const toast = useToast();
  const allowed = useTradeGuard();
  const rebalanceAll = useRebalanceAll();
  const run = () =>
    rebalanceAll(basketIds)
      .then(() => toast({ kind: "ok", title: "Rebalanced your baskets", description: "Back to target weights. No network fees." }))
      .catch(() => toast({ kind: "err", title: "Couldn’t rebalance", description: "Try again in a moment." }));
  return () => {
    if (!basketIds.length) return toast({ kind: "ok", title: "Nothing to rebalance", description: "Buy a basket first." });
    if (!allowed()) return;
    const count = basketIds.length === 1 ? "your basket" : `your ${basketIds.length} baskets`;
    Alert.alert("Rebalance now?", `This sells and buys inside ${count} to bring each back to its target weights. No network fees.`, [
      { text: "Cancel", style: "cancel" },
      { text: "Rebalance", onPress: run },
    ]);
  };
}
