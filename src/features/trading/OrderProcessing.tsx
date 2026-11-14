import { useEffect, useState } from "react";
import { ActivityIndicator } from "react-native";
import { ProgressSteps, type StepState } from "@/components/dialogs/ProgressSteps";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { COLORS } from "@/constants/theme";
import { formatUsd } from "@/lib/format";

type OrderProcessingProps = { side: "Buy" | "Sell"; basketName: string; amount: number; tickers: string[]; onClose: () => void };

// How long each step shows before the next one starts; useOrder keeps this screen up long enough to see them all.
export const STEP_MS = 550;

// Live progress for an order: one step per stock, then confirming on Base. Selling ends with the cash in your balance.
export function OrderProcessing({ side, basketName, amount, tickers, onClose }: OrderProcessingProps) {
  const sell = side === "Sell";
  const labels = sell
    ? [...tickers.map((t) => `Selling ${t}`), "Confirming on Base", `Back in your balance · ${formatUsd(amount)}`]
    : [`Paid ${formatUsd(amount)}`, ...tickers.map((t) => `Buying ${t}`), "Confirming on Base"];
  const [now, setNow] = useState(sell ? 0 : 1);
  useEffect(() => {
    const timer = setInterval(() => setNow((n) => Math.min(n + 1, labels.length - 1)), STEP_MS);
    return () => clearInterval(timer);
  }, [labels.length]);
  const state = (i: number): StepState => (i < now ? "done" : i === now ? "now" : "todo");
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
