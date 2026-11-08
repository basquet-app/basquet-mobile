import { useState } from "react";
import { StatusView } from "@/components/dialogs/StatusView";
import { TextField } from "@/components/forms/TextField";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { GasFree } from "@/components/ui/GasFree";
import { formatUsd } from "@/lib/format";
import { shareTrade } from "@/services/my-posts";

type OrderDoneProps = { side: "Buy" | "Sell"; basketId: string; basketName: string; amount: number; stocks: number; repeats?: string; onClose: () => void };

// The web Bought/Sold screen, with an optional note; closing shares the trade to Feed.
export function OrderDone({ side, basketId, basketName, amount, stocks, repeats, onClose }: OrderDoneProps) {
  const [note, setNote] = useState("");
  const sold = side === "Sell";
  const close = () => {
    shareTrade({ basketId, action: sold ? "Sold" : "Bought", body: note.trim() });
    onClose();
  };
  return (
    <StatusView
      kind="ok"
      icon="check"
      title={sold ? `Sold ${formatUsd(amount)} of ${basketName}` : `You own ${basketName}`}
      description={sold ? "The cash is back in your balance." : `${formatUsd(amount)} bought across ${stocks} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`}
      details={[
        { label: "Amount", value: formatUsd(amount) },
        ...(sold ? [] : [{ label: "Repeats", value: repeats ? `Every ${repeats}` : "One time" }]),
        { label: "Network fee", value: <GasFree /> },
      ]}
      actions={
        <>
          <Button size="lg" onPress={close}>
            Done
          </Button>
          <Button size="lg" variant="secondary" leading={<BrandIcon name="x" size={16} className="text-on-paper" />}>
            Share to X
          </Button>
        </>
      }
    >
      <TextField
        label="Add a note (optional)"
        placeholder={sold ? "Why did you sell?" : "Why did you buy?"}
        hint="Your trade shows on Feed and the basket page."
        value={note}
        onChangeText={setNote}
        maxLength={280}
        className="w-full"
      />
    </StatusView>
  );
}
