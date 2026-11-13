import type { IconName } from "@/constants/icons";

export type PortfolioPosition = {
  basketId: string;
  value: number;
  returnPct: number;
  weight: number;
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
  change: number;
  changePct: number;
  balance: number;
  positions: PortfolioPosition[];
  recurring: RecurringBuy[];
  /** The first load failed, so the zeros aren't real; call it to try again. */
  retry?: () => void;
};
