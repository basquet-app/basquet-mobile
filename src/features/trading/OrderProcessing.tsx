import { ActivityIndicator } from "react-native";
import { ProgressSteps } from "@/components/dialogs/ProgressSteps";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { COLORS } from "@/constants/theme";
import { formatUsd } from "@/lib/format";

type OrderProcessingProps = { side: "Buy" | "Sell"; basketName: string; amount: number; stocks: number; onClose: () => void };

// Live progress for an order; selling runs the same three steps in reverse, ending with cash in your balance.
export function OrderProcessing({ side, basketName, amount, stocks, onClose }: OrderProcessingProps) {
  const steps =
    side === "Sell"
      ? [
          { label: `Selling ${stocks} stocks`, state: "done" as const },
          { label: "Settling on Base", state: "now" as const },
          { label: `Back in your balance · ${formatUsd(amount)}`, state: "todo" as const },
        ]
      : [
          { label: `Payment confirmed · ${formatUsd(amount)}`, state: "done" as const },
          { label: `Splitting across ${stocks} stocks`, state: "now" as const },
          { label: "Settling on Base", state: "todo" as const },
        ];
  return (
    <StatusView
      kind="info"
      icon="basket"
      visual={<ActivityIndicator size="large" color={COLORS.lime} className="size-18" />}
      title={`${side === "Sell" ? "Selling" : "Buying"} ${basketName}`}
      description="This takes a few seconds. You can close this, and we’ll let you know when it’s done."
      actions={
        <Button size="lg" variant="tertiary" onPress={onClose}>
          Close
        </Button>
      }
    >
      <ProgressSteps steps={steps} />
    </StatusView>
  );
}
