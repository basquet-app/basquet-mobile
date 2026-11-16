import type { IconName } from "@/constants/icons";

export type PortfolioPosition = {
  basketId: string;
  value: number;
  /** What you paid for what you still hold. */
  cost: number;
  /** When you first bought it (ISO), for the mark on the basket chart; null for a gift. */
  boughtAt: string | null;
  /** Each day you bought or sold it, for the B and S marks on its chart. */
  trades: { day: string; side: "buy" | "sell"; at?: string }[];
  returnPct: number;
  weight: number;
  /** How far it sits from its target weights, in basis points; null when a price is missing. */
  driftBps?: number | null;
};

export type ActivityItem = {
  id: string;
  icon: IconName;
  title: string;
  detail: string;
  amount?: number;
  href?: string;
  txUrl?: string;
};

export type RecurringBuy = {
  id: string;
  basketId: string;
  amount: number;
  cadence: string;
  nextBuy: string;
  buys: number;
  paused?: boolean;
};

export type Portfolio = {
  value: number;
  /** What the baskets are worth, without cash: the balance chart plots this, so deposits don't read as gains. */
  invested: number;
  change: number;
  changePct: number;
  balance: number;
  positions: PortfolioPosition[];
  recurring: RecurringBuy[];
  /** The first load failed, so the zeros aren't real; call it to try again. */
  retry?: () => void;
};
