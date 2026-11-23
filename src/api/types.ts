import type { NotificationPrefKey } from "@/constants/notification-prefs";
import type { Basket, BasketTag } from "@/types/basket";
import type { Person } from "@/types/person";
import type { Trade } from "@/types/portfolio";
import type { AllocationItem } from "@/types/stock";
import type { Reaction, SubjectPreview } from "@/types/social";

// What the backend sends. Money arrives as decimal strings ("25.00"); mappers.ts turns these into the app's types.

export type BasketDto = Omit<Basket, "minAmount" | "curator" | "tags"> & { minAmount: string; curator: Person | null; tags: BasketTag[] };
export type StockDto = { ticker: string; name: string; price: string; change: number; tradable?: boolean };

// eligible, xHandle and alerts are newer fields; an older backend leaves them out.
export type MeDto = Person & { id: string; walletAddress: string | null; walletDelegated: boolean; cash: string; eligible?: boolean; xHandle?: string | null; alerts?: boolean; notifications?: Partial<Record<NotificationPrefKey, boolean>> };

export type PortfolioDto = {
  tradeHistory?: Record<string, Trade[]>;
  cash: string;
  onHold: string;
  invested: string;
  total: string;
  change: string;
  changePct: number;
  positions: { basketId: string; name: string; value: string; cost: string; boughtAt?: string | null; trades?: Trade[]; returnPct: number; weight: number; driftBps?: number | null }[];
  exposure: { ticker: string; value: string; weight: number }[];
};

export type HistoryDto = { period: string; points: { day: string; at?: string; value: number | string }[] };

export type PostDto = {
  id: string;
  author: Person | null;
  createdAt: string;
  action: string;
  subject: { type: "basket" | "stock"; id: string; name: string };
  preview: SubjectPreview & { items: AllocationItem[] };
  body: string;
  reactions: Reaction[];
};
export type PageDto<T> = { posts: T[]; next: string | null };

export type ProfileDto = { person: Person; xHandle?: string | null; followers: number; following: number; isFollowing: boolean };

export type NotificationDto = { id: string; icon: string; title: string; body: string; href: string; createdAt: string; unread: boolean };

export type GiftDto = {
  id: string;
  code: string;
  from: Person | null;
  to: Person | null;
  /** The address an email gift went to; only in the sender's own lists. */
  toEmail?: string | null;
  amount: string;
  basketId: string;
  basketName: string;
  message: string | null;
  status: "pending" | "claimed" | "expired" | "cancelled" | "declined";
  expiresAt: string;
  createdAt: string;
  orderId: string | null;
};

export type OrderDto = {
  id: string;
  kind: "buy" | "sell" | "rebalance" | "sell_stock";
  basketId: string;
  amount: string;
  filled: string | null;
  status: "created" | "submitted" | "filled" | "failed";
  failureReason: string | null;
  txHash: string | null;
  /** The maker's cut of a buy, sent to them with the swaps. */
  fee?: { amount: string; bps: number; recipient: { handle: string | null } } | null;
  createdAt: string;
  /** Last status change; for a filled order, when it filled. */
  updatedAt?: string;
  /** One per stock and side; shares and price are set once that stock's trade has filled. */
  legs?: { ticker: string; side?: "buy" | "sell"; amount?: string; shares?: string | null; price: string | null }[];
  /** A trade the person signs in the app (no Basquet key on their wallet): the exact Privy request to sign, while it waits. */
  toSign?: { executionId: string; url: string; body: Record<string, unknown>; expiry: string; idempotencyKey: string } | null;
};

export type RecurringDto = { id: string; basketId: string; amount: string; cadence: "weekly" | "monthly"; status: "active" | "paused"; nextRunAt: string; buys: number; lastError: string | null };

export type SearchHitDto = { id: string; kind: "basket" | "stock"; title: string; caption: string; href: string; change?: number; items?: AllocationItem[] };
export type SearchDto = { baskets: SearchHitDto[]; stocks: SearchHitDto[]; people: Person[] };

export type ActivityDto = {
  id: string;
  kind: "buy" | "sell" | "rebalance" | "deposit" | "withdrawal" | "gift_sent" | "gift_received" | "gift_claimed" | "creator_fee";
  txHash?: string | null;
  title: string;
  detail: string;
  amount: string | null;
  href: string | null;
  createdAt: string;
  /** Deposits only: how the money came in. */
  source?: "card" | "wallet" | null;
};

export type AskReplyDto = { takeaway: string; points: string[]; paragraphs: string[]; compare?: [string, string]; plan?: { basketId: string; amount: number; cadence: "weekly" | "monthly" } };
export type AskChatSummaryDto = { id: string; title: string; updatedAt: string };
// A saved question is { text }; a saved answer is the reply exactly as it came back.
export type AskSavedMessageDto = { role: "user" | "assistant"; content: { text: string } | AskReplyDto; createdAt: string };
export type AskChatDto = AskChatSummaryDto & { messages: AskSavedMessageDto[] };
