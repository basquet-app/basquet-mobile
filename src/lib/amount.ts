import { formatUsd } from "./format";

// The most one order can spend; the API refuses more.
export const ORDER_LIMIT = 10_000;

// USDC balances have six decimals and orders take whole cents, so what you can spend is your cash rounded down to the cent.
export function spendableCash(cash: number) {
  return Math.floor(Math.round(Math.max(0, cash) * 1_000_000) / 10_000) / 100;
}

// Max on a buy, and the "Available to spend" figure above the swipe: spendable cash, up to the per-order limit.
export const maxBuyAmount = (cash: number) => Math.min(spendableCash(cash), ORDER_LIMIT);

// How much more to deposit before this buy (or the basket's minimum, if more) can go through; 0 when you have enough.
export function buyShortfall(amount: number, minAmount: number, cash: number) {
  const gap = Math.round((Math.max(amount, minAmount) - spendableCash(cash)) * 100) / 100;
  return gap > 0 ? gap : 0;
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
  if (side === "Buy" && n > ORDER_LIMIT) return { text: `The most per order is ${formatUsd(ORDER_LIMIT)}.`, error: true };
  if (value !== "" && n < min) return { text: `The minimum is ${formatUsd(min)}.`, error: true };
  if (note) return { text: note, error: false };
  if (balance != null && showAvailable) return { text: `${formatUsd(balance)} available`, error: false };
  return null;
}
