import { formatUsd } from "./format";

// USDC balances have six decimals. Orders accept cents and are capped at $10,000.
export function maxBuyAmount(cash: number) {
  const micros = Math.round(Math.max(0, Math.min(cash, 10_000)) * 1_000_000);
  return Math.floor(micros / 10_000) / 100;
}

export function sanitizeAmount(raw: string) {
  return raw
    .replace(/[^0-9.]/g, "")
    .replace(/(\..*)\./g, "$1")
    .replace(/^(\d*\.\d{0,2}).*$/, "$1");
}

type AmountCheck = {
  value: string;
  balance?: number;
  min?: number;
  note?: string;
  /** Selling checks against what you hold, not your cash balance. */
  side?: "Buy" | "Sell";
  /** Off where the balance is already shown nearby, so the hint only speaks up for problems. */
  showAvailable?: boolean;
  /** The buy screen shows a red balance and Deposit instead, so it skips the over-balance sentence. */
  quietOverBalance?: boolean;
};

export function amountHint({ value, balance, min = 1, note, side = "Buy", showAvailable = true, quietOverBalance }: AmountCheck) {
  const n = parseFloat(value) || 0;
  if (balance != null && n > balance) {
    if (quietOverBalance) return null;
    const text = side === "Sell" ? `You hold ${formatUsd(balance)} of this basket. Lower the amount.` : `That’s more than your ${formatUsd(balance)} balance. Lower the amount or deposit more.`;
    return { text, error: true };
  }
  if (value !== "" && n < min) return { text: `The minimum is ${formatUsd(min)}.`, error: true };
  if (note) return { text: note, error: false };
  if (balance != null && showAvailable) return { text: `${formatUsd(balance)} available`, error: false };
  return null;
}
