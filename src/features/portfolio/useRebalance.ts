import { useDialog } from "@/components/dialogs/dialog-context";
import { useToast } from "@/components/toasts/toast-context";
import { useTradeGuard } from "@/features/trading/useTradeGuard";
import { useRebalanceAll } from "@/services/orders";

// Rebalance places one order per basket, so it asks first; the result is said once the orders are in, not before.
export function useRebalance(basketIds: string[]) {
  const toast = useToast();
  const dialog = useDialog();
  const allowed = useTradeGuard({ needsKey: false });
  const rebalanceAll = useRebalanceAll();
  const run = () =>
    rebalanceAll(basketIds)
      .then((traded) =>
        toast(
          traded
            ? { kind: "ok", title: "Rebalanced your baskets", description: "Each one is back to its target weights." }
            : { kind: "ok", title: "Already on target", description: "Your baskets are close enough to their weights. Nothing traded." },
        ),
      )
      .catch(() => toast({ kind: "err", title: "Couldn’t rebalance", description: "Try again in a moment." }));
  return () => {
    if (!basketIds.length) return toast({ kind: "ok", title: "Nothing to rebalance", description: "Buy a basket first." });
    if (!allowed()) return;
    const count = basketIds.length === 1 ? "your basket" : `your ${basketIds.length} baskets`;
    dialog({
      title: "Rebalance now?",
      message: `This sells what's above target and buys what's below inside ${count}, so only the difference trades.`,
      buttons: [
        { text: "Rebalance", onPress: run },
        { text: "Cancel", style: "cancel" },
      ],
    });
  };
}
