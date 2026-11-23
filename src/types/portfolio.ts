import type { IconName } from "@/constants/icons";

// A trade on a chart: its day, its time (for the 1H and 1D ranges) and whether it was a buy, a sell or a gift received.
export type Trade = { day: string; side: "buy" | "sell" | "gift"; at?: string };

export type PortfolioPosition = {
  basketId: string;
  value: number;
  /** What you paid for what you still hold. */
  cost: number;
  /** When you first bought it (ISO), for the mark on the basket chart; null for a gift. */
  boughtAt: string | null;
  /** Each day you bought or sold it, for the B and S marks on its chart. */
  trades: Trade[];
  returnPct: number;
  weight: number;
  /** How far it sits from its target weights, in basis points; null when a price is missing. */
  driftBps?: number | null;
};

export type ActivityKind = "buy" | "sell" | "rebalance" | "deposit" | "withdrawal" | "gift_sent" | "gift_received" | "gift_claimed" | "creator_fee";

export type ActivityItem = {
  id: string;
  kind: ActivityKind;
  icon: IconName;
  title: string;
  /** The row's second line: status (when worth saying) and the clock time. */
  detail: string;
  status: string;
  pending: boolean;
  failed: boolean;
  amount?: number;
  /** Money that came to you (sells, deposits, claimed gifts), shown with a +. */
  incoming: boolean;
  href?: string;
  txHash?: string;
  txUrl?: string;
  source?: "card" | "wallet";
  createdAt: string;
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
