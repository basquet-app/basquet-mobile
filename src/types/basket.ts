import type { Person } from "./person";
import type { AllocationItem } from "./stock";

export type Period = "1H" | "1D" | "1M" | "1Y" | "ALL";

export type TagTone = "neutral" | "accent" | "up" | "down" | "warn";

export type BasketTag = {
  label: string;
  tone?: TagTone;
};

export type Basket = {
  id: string;
  name: string;
  description: string;
  curator: Person;
  allocation: AllocationItem[];
  returnPct: number;
  period: Period;
  // The day the return history starts, when it's shorter than the period.
  since?: string | null;
  /** Made after its return's window began, so the return is what its stocks did, labelled "if held". */
  hypothetical?: boolean;
  tags?: BasketTag[];
  spark: number[];
  holders: number;
  minAmount: number;
  /** The maker's share of each buy by someone else; absent or null when there's none. */
  creatorFee?: { bps: number } | null;
  featured?: boolean;
  /** When the maker last changed the weights; absent if they never have. */
  weightsUpdatedAt?: string | null;
  /** How hard the basket moves day to day, for side-by-side comparisons. */
  swing?: "Low" | "Medium" | "High";
};
