import type { Person } from "./person";
import type { AllocationItem } from "./stock";

export type Period = "1M" | "6M" | "1Y" | "ALL";

export type TagTone = "neutral" | "accent" | "up" | "down";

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
  tags?: BasketTag[];
  spark: number[];
  holders: number;
  minAmount: number;
  featured?: boolean;
  /** When the maker last changed the weights; absent if they never have. */
  weightsUpdatedAt?: string | null;
  /** How hard the basket moves day to day, for side-by-side comparisons. */
  swing?: "Low" | "Medium" | "High";
};
