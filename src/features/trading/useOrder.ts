import { useState } from "react";
import { simulateRequest } from "@/lib/simulate";

type OrderOptions = { balance: number; minAmount: number; initialAmount?: string };

// One buy or sell: the amount, how often, and the form → processing → done steps.
export function useOrder({ balance, minAmount, initialAmount = "25" }: OrderOptions) {
  const [step, setStep] = useState<"form" | "processing" | "done">("form");
  const [amount, setAmount] = useState(initialAmount);
  const [frequency, setFrequency] = useState("once");
  const value = parseFloat(amount) || 0;

  async function submit() {
    setStep("processing");
    await simulateRequest(2200);
    setStep("done");
  }

  return {
    step,
    amount,
    setAmount,
    frequency,
    setFrequency,
    value,
    invalid: value < minAmount || value > balance,
    repeats: frequency === "once" ? undefined : frequency,
    submit,
  };
}

export type Order = ReturnType<typeof useOrder>;
