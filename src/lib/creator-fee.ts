import type { Basket } from "@/types/basket";

export type CreatorFee = { bps: number; amount: number; handle: string };

type FeeBasket = Pick<Basket, "creatorFee" | "curator">;

// The rate you'd pay on this basket: none on your own.
export const creatorFeeBpsFor = (basket: FeeBasket, myHandle: string | null | undefined) =>
  myHandle && basket.curator.handle === myHandle ? 0 : (basket.creatorFee?.bps ?? 0);

// The maker's cut of a buy, as the backend takes it: out of the amount, rounded down.
export function creatorFeeOf(basket: FeeBasket, myHandle: string | null | undefined, amount: number): CreatorFee | null {
  const bps = creatorFeeBpsFor(basket, myHandle);
  if (!bps) return null;
  return { bps, amount: Math.floor(amount * bps * 100) / 1_000_000, handle: basket.curator.handle };
}

export const feePercent = (bps: number) => `${(bps / 100).toLocaleString("en-US", { maximumFractionDigits: 2 })}%`;
