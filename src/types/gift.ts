import type { Person } from "./person";
import type { AllocationItem } from "./stock";

export type GiftStatus = "ready" | "pending" | "claimed";

export type Gift = {
  code: string;
  from: string;
  to?: string;
  amount: number;
  basketId: string;
  basketName: string;
  message?: string;
  status: GiftStatus;
};

export type SentGift = {
  id: string;
  /** The claim code, so a waiting gift's link can be passed on again. */
  code: string;
  to: Person;
  /** Set for a gift sent to an email address. */
  toEmail?: string;
  amount: number;
  basketName: string;
  status: Exclude<GiftStatus, "ready">;
  when: string;
  /** Time left to claim, for gifts still waiting. */
  expiresIn?: string;
  /** What the gift is worth today, once claimed. */
  value?: number;
  items?: AllocationItem[];
};

export type ReceivedGift = {
  id: string;
  /** The claim code; claiming sends it to the backend. */
  code?: string;
  from: Person;
  amount: number;
  basketName: string;
  status: "ready" | "claimed";
  when: string;
  message?: string;
  /** What the gift is worth today, once claimed. */
  value?: number;
  items?: AllocationItem[];
};
