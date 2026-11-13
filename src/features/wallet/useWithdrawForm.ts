import { useState } from "react";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { useWithdraw, type Withdrawal } from "@/services/withdrawals";

const ADDRESS = /^0x[0-9a-fA-F]{40}$/;
export const MIN_WITHDRAWAL = 1;

// The withdraw form and its steps: fill in, confirm, sending, then sent, still on its way, or failed.
export function useWithdrawForm(cash: number) {
  const withdraw = useWithdraw();
  const [keys] = useState(intentKeys);
  const [step, setStep] = useState<"form" | "confirm" | "sending" | "sent" | "pending" | "failed">("form");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<Withdrawal>();
  const [error, setError] = useState<string>();

  const value = Number(amount) || 0;
  const all = value > 0 && Math.abs(value - cash) < 0.005;
  const address = to.trim();
  const addressError = address && !ADDRESS.test(address) ? "Enter a Base address: 0x followed by 40 letters and numbers" : undefined;
  const amountError = value > cash ? `You have $${cash.toFixed(2)} available` : amount && value < MIN_WITHDRAWAL ? `Minimum is $${MIN_WITHDRAWAL}` : undefined;
  const ready = ADDRESS.test(address) && value >= MIN_WITHDRAWAL && value <= cash;

  async function send() {
    setStep("sending");
    setError(undefined);
    // Sending everything says "all", so rounding never leaves dust behind.
    const request = { to: address, amount: all ? ("all" as const) : value };
    try {
      track("withdrawal_started", { amount: value });
      const done = await withdraw(request, keys.for(JSON.stringify(request)));
      keys.settled();
      setResult(done);
      if (done.status === "failed") setError(done.failureReason ?? undefined);
      track(done.status === "failed" ? "withdrawal_failed" : "withdrawal_sent", { amount: value });
      setStep(done.status === "sent" ? "sent" : done.status === "failed" ? "failed" : "pending");
    } catch (e) {
      track("withdrawal_failed", { amount: value });
      setError(e instanceof Error ? e.message : undefined);
      setStep("failed");
    }
  }

  return { step, setStep, to, setTo, address, amount, setAmount: (text: string) => setAmount(text.replace(/[^0-9.]/g, "")), setMax: () => setAmount(cash.toFixed(2)), value, addressError, amountError, ready, send, result, error };
}
