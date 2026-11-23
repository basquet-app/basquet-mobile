import { useState } from "react";
import { StatusView } from "@/components/dialogs/StatusView";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { TRADING_OFF } from "@/constants/copy";
import { useTurnOnTrading } from "@/services/trading-on";
import { TradingScope } from "./TradingScope";

// One-time approval before the first real trade, with exactly what it allows: lets Basquet place the trades you ask for,
// your recurring buys and the gifts you send.
export function TurnOnTrading({ onClose }: { onClose: () => void }) {
  const turnOn = useTurnOnTrading();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  async function confirm() {
    setBusy(true);
    try {
      await turnOn();
    } catch (error) {
      const noWallet = error instanceof Error && error.message === "no_wallet";
      toast({ kind: "err", title: noWallet ? TRADING_OFF.noWallet : TRADING_OFF.failed });
    } finally {
      setBusy(false);
    }
  }
  return (
    <StatusView
      kind="ok"
      icon="zap"
      title={TRADING_OFF.title}
      description={TRADING_OFF.detail}
      actions={
        <>
          <Button size="lg" loading={busy} onPress={confirm}>
            {TRADING_OFF.action}
          </Button>
          <Button size="lg" variant="tertiary" onPress={onClose}>
            Not now
          </Button>
        </>
      }
    >
      <TradingScope />
    </StatusView>
  );
}
