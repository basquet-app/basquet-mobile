import { useEffect, useState } from "react";
import { ActivityIndicator } from "react-native";
import type { OrderDto } from "@/api/types";
import { ProgressSteps, type StepState } from "@/components/dialogs/ProgressSteps";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { COLORS } from "@/constants/theme";
import { formatUsd } from "@/lib/format";

type OrderProcessingProps = { side: "Buy" | "Sell"; basketName: string; amount: number; tickers: string[]; order?: OrderDto; onClose: () => void };

// Gap between steps ticking over once they've really happened, so a fill that lands all at once still reads in order.
export const STEP_MS = 110;

// Progress that follows the real order in three steps: the stocks step finishes when they have all filled, Confirming when the order has.
// Steps never run ahead of the backend; they only catch up, one beat apart.
export function OrderProcessing({ side, basketName, amount, tickers, order, onClose }: OrderProcessingProps) {
  const sell = side === "Sell";
  const filled = order?.status === "filled";
  // The stocks step finishes once every stock's trade has filled.
  const traded = filled || (tickers.length > 0 && tickers.every((t) => Boolean(order?.legs?.find((l) => l.ticker === t)?.price)));
  const what = tickers.length === 1 ? tickers[0] : `${tickers.length} stocks`;
  const labels = sell ? [`Selling ${what}`, "Confirming on Base", `Back in your balance · ${formatUsd(amount)}`] : [`Paid ${formatUsd(amount)}`, `Buying ${what}`, "Confirming on Base"];
  const real = sell ? [traded, filled, filled] : [true, traded, filled];
  // How many leading steps have truly finished.
  const target = real.findIndex((done) => !done) === -1 ? real.length : real.findIndex((done) => !done);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= target) return;
    const timer = setTimeout(() => setShown((n) => Math.min(n + 1, target)), STEP_MS);
    return () => clearTimeout(timer);
  }, [shown, target]);
  const state = (i: number): StepState => (i < shown ? "done" : i === shown ? "now" : "todo");
  return (
    <StatusView
      kind="info"
      icon="basket"
      visual={<ActivityIndicator size="large" color={COLORS.lime} className="size-18" />}
      title={`${sell ? "Selling" : "Buying"} ${basketName}`}
      description="This takes a few seconds. You can close this. We’ll let you know when it’s done."
      actions={
        <Button size="lg" variant="tertiary" onPress={onClose}>
          Close
        </Button>
      }
    >
      <ProgressSteps steps={labels.map((label, i) => ({ label, state: state(i) }))} />
    </StatusView>
  );
}
