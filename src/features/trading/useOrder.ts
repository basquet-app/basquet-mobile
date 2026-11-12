import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { errorCode } from "@/api/optional";
import type { OrderDto } from "@/api/types";
import { useToast } from "@/components/toasts/toast-context";
import { intentKeys } from "@/lib/intent-keys";
import { isPending, usePlaceOrder, useStartRecurring } from "@/services/orders";

type OrderOptions = { basketId: string; side: "Buy" | "Sell"; balance: number; minAmount: number; initialAmount?: string; ticker?: string };

const CADENCE: Record<string, "weekly" | "monthly"> = { Monday: "weekly", "1st of the month": "monthly" };

// One buy or sell (of the basket, or one stock in it): the amount, how often, and the form → processing → done, still processing, or failed steps, against the backend.
export function useOrder({ basketId, side, balance, minAmount, initialAmount = "25", ticker }: OrderOptions) {
  const [step, setStep] = useState<"form" | "processing" | "done" | "pending" | "failed">("form");
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const [amount, setAmount] = useState(initialAmount);
  const [frequency, setFrequency] = useState("once");
  const [result, setResult] = useState<OrderDto | undefined>();
  const [error, setError] = useState<string | undefined>();
  const client = useQueryClient();
  const place = usePlaceOrder();
  const startRecurring = useStartRecurring();
  const value = parseFloat(amount) || 0;

  async function submit() {
    setStep("processing");
    try {
      // Selling everything you hold sends "all", so rounding never leaves dust behind.
      const all = side === "Sell" && Math.abs(value - balance) < 0.01;
      // A ticker sells just that stock's units in this basket.
      const kind = side === "Buy" ? "buy" : ticker ? "sell_stock" : "sell";
      const request: Parameters<typeof place>[0] = { kind, basketId, ticker, amount: all ? "all" : value };
      const order = await place(request, keys.for(JSON.stringify(request)));
      keys.settled();
      setResult(order);
      if (order.status === "failed") throw new Error(order.failureReason ?? "The order didn’t go through.");
      // The buy is done either way: a repeat that couldn't be set up is its own message, never "your order failed".
      if (side === "Buy" && CADENCE[frequency]) {
        await startRecurring({ basketId, amount: value, cadence: CADENCE[frequency] }).catch(() =>
          toast({ kind: "err", title: "Couldn’t set up the repeat", description: "Your buy went through. Set the repeat again from the basket." }),
        );
      }
      setStep(isPending(order) ? "pending" : "done");
    } catch (e) {
      // Refreshing your account flips the screen to the not-eligible state.
      if (errorCode(e) === "not_eligible") client.invalidateQueries({ queryKey: ["me"] });
      setError(e instanceof Error ? e.message : "The order didn’t go through.");
      setStep("failed");
    }
  }

  return {
    step,
    amount,
    setAmount,
    frequency,
    setFrequency,
    value,
    result,
    error,
    invalid: value < minAmount || value > balance,
    repeats: frequency === "once" ? undefined : frequency,
    submit,
    retry: () => setStep("form"),
  };
}

export type Order = ReturnType<typeof useOrder>;
