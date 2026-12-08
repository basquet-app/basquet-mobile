import { useQueryClient } from "@tanstack/react-query";
import { ORDER_LIMIT } from "@/lib/amount";
import { useState } from "react";
import { errorCode } from "@/api/optional";
import type { OrderDto } from "@/api/types";
import { useToast } from "@/components/toasts/toast-context";
import { CADENCE } from "@/constants/frequencies";
import { intentKeys } from "@/lib/intent-keys";
import { isPending, usePlaceOrder, useStartRecurring } from "@/services/orders";

type OrderOptions = { basketId: string; side: "Buy" | "Sell"; balance: number; minAmount: number; initialAmount?: string; ticker?: string; creatorFeeBps?: number };

// One buy or sell (of the basket, or one stock in it): the amount, how often, and the form → processing → done, still processing, or failed steps, against the backend.
export function useOrder({ basketId, side, balance, minAmount, initialAmount = "5", ticker, creatorFeeBps = 0 }: OrderOptions) {
  const [step, setStep] = useState<"form" | "processing" | "done" | "pending" | "failed">("form");
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const [typed, setTyped] = useState<string | null>(null);
  // Holdings load after the screen opens, so until you pick an amount a sell starts at what you hold when that's less.
  const held = (Math.floor(balance * 100) / 100).toFixed(2);
  const amount = typed ?? (side === "Sell" && balance > 0 && (parseFloat(initialAmount) || 0) > balance ? held : initialAmount);
  const setAmount = (next: string) => setTyped(next);
  const [frequency, setFrequency] = useState("once");
  const [result, setResult] = useState<OrderDto | undefined>();
  // The latest state of the order while it runs, so processing shows what has really filled.
  const [live, setLive] = useState<OrderDto | undefined>();
  const [error, setError] = useState<string | undefined>();
  // A filled order waits here until the processing screen has shown all three steps.
  const [filled, setFilled] = useState(false);
  const client = useQueryClient();
  const place = usePlaceOrder();
  const startRecurring = useStartRecurring();
  const value = parseFloat(amount) || 0;

  async function submit() {
    setStep("processing");
    setFilled(false);
    try {
      // Selling everything you hold sends "all", so rounding never leaves dust behind.
      const all = side === "Sell" && Math.abs(value - balance) < 0.01;
      // A ticker sells just that stock's units in this basket.
      const kind = side === "Buy" ? "buy" : ticker ? "sell_stock" : "sell";
      const request: Parameters<typeof place>[0] = { kind, basketId, ticker, amount: all ? "all" : value, ...(kind === "buy" ? { creatorFeeBps } : {}) };
      const order = await place(request, keys.for(JSON.stringify(request)), setLive);
      keys.settled();
      setResult(order);
      setLive(order);
      if (order.status === "failed") throw new Error(order.failureReason ?? "Nothing was charged. Try again in a moment.");
      // The buy is done either way: a repeat that couldn't be set up is its own message, never "your order failed".
      if (side === "Buy" && CADENCE[frequency]) {
        await startRecurring({ basketId, amount: value, cadence: CADENCE[frequency] }).catch(() =>
          toast({ kind: "err", title: "Couldn’t set up the recurring buy", description: "Your buy went through. Set up the recurring buy again from the basket." }),
        );
      }
      // Still running: say so now. Filled: the processing screen finishes ticking its steps, then calls showResult.
      if (isPending(order)) setStep("pending");
      else setFilled(true);
    } catch (e) {
      // Refreshing your account flips the screen to the not-eligible state.
      if (errorCode(e) === "not_eligible") client.invalidateQueries({ queryKey: ["me"] });
      setError(e instanceof Error ? e.message : "Nothing was charged. Try again in a moment.");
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
    live,
    error,
    // The basket's minimum applies to buys; any sell up to what you hold is fine.
    invalid: value <= 0 || value > balance + 0.005 || (side === "Buy" && (value < minAmount || value > ORDER_LIMIT)),
    repeats: frequency === "once" ? undefined : frequency,
    submit,
    showResult: () => filled && setStep("done"),
    retry: () => setStep("form"),
  };
}

export type Order = ReturnType<typeof useOrder>;
