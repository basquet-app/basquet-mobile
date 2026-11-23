import type { Basket } from "@/types/basket";

export type CreatorFee = { bps: number; amount: number; handle: string };

type FeeBasket = Pick<Basket, "creatorFee" | "curator">;

type Handle = string | null | undefined;

// The rate you'd pay on this basket: none on your own, or on a gift from the person who made it (payerHandle).
export const creatorFeeBpsFor = (basket: FeeBasket, myHandle: Handle, payerHandle?: Handle) =>
  [myHandle, payerHandle].some((h) => h && basket.curator.handle === h) ? 0 : (basket.creatorFee?.bps ?? 0);

// The maker's cut of a buy, as the backend takes it: out of the amount, rounded down.
export function creatorFeeOf(basket: FeeBasket, myHandle: Handle, amount: number, payerHandle?: Handle): CreatorFee | null {
  const bps = creatorFeeBpsFor(basket, myHandle, payerHandle);
  if (!bps) return null;
  return { bps, amount: Math.floor(amount * bps * 100) / 1_000_000, handle: basket.curator.handle };
}

// Fees can be a fraction of a cent ($5 at 0.5% is $0.025): show that exactly instead of rounding it up to $0.03.
const precise = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 3 });
export const formatFee = (amount: number) => precise.format(Math.floor(amount * 1000 + 1e-6) / 1000);

export const feePercent = (bps: number) => `${(bps / 100).toLocaleString("en-US", { maximumFractionDigits: 2 })}%`;
