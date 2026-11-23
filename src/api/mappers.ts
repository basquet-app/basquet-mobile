import type { IconName } from "@/constants/icons";
import { ICON_PATHS } from "@/constants/icons";
import { isToday, shortDay, timeAgo } from "@/lib/time-ago";
import type { Basket } from "@/types/basket";
import type { AppNotification } from "@/types/notification";
import type { Person } from "@/types/person";
import type { ActivityItem, RecurringBuy } from "@/types/portfolio";
import { clockTime } from "@/lib/activity-groups";
import { txUrl } from "@/lib/explorer";
import type { Post } from "@/types/social";
import type { Stock } from "@/types/stock";
import type { ActivityDto, BasketDto, NotificationDto, PostDto, RecurringDto, StockDto } from "./types";

// Someone whose account was removed still renders, as "Someone".
const UNKNOWN: Person = { name: "Someone", handle: "unknown" };

export const toMoney = (value: string | null | undefined) => (value ? Number(value) : 0);

export function toBasket(dto: BasketDto): Basket {
  return { ...dto, curator: dto.curator ?? UNKNOWN, minAmount: toMoney(dto.minAmount) };
}

export function toStock(dto: StockDto): Stock {
  return { ticker: dto.ticker, name: dto.name, price: toMoney(dto.price), change: dto.change, color: 1, tradable: dto.tradable ?? true };
}

export function toPost(dto: PostDto): Post {
  return { ...dto, author: dto.author ?? UNKNOWN, time: timeAgo(dto.createdAt) };
}

// The backend names an icon; anything the app doesn't draw falls back to the bell.
const toIcon = (name: string): IconName => (name in ICON_PATHS ? (name as IconName) : "bell");

export function toNotification(dto: NotificationDto): AppNotification {
  return { ...dto, icon: toIcon(dto.icon), time: timeAgo(dto.createdAt), when: isToday(dto.createdAt) ? "today" : "earlier" };
}

export function toRecurring(dto: RecurringDto): RecurringBuy {
  return { id: dto.id, basketId: dto.basketId, amount: toMoney(dto.amount), cadence: `every ${dto.cadence === "weekly" ? "week" : "month"}`, nextBuy: shortDay(dto.nextRunAt), buys: dto.buys, paused: dto.status === "paused" };
}

const ACTIVITY_ICONS: Record<ActivityDto["kind"], IconName> = {
  buy: "plus",
  sell: "minus",
  rebalance: "repeat",
  deposit: "deposit",
  gift_sent: "gift",
  gift_received: "gift",
  gift_claimed: "gift",
  withdrawal: "withdraw",
  creator_fee: "sparkle",
};

// A gift sent to you only becomes yours when you claim it, so the claim row carries the +, not the "sent you" row.
const INCOMING = new Set<ActivityDto["kind"]>(["sell", "deposit", "gift_claimed", "creator_fee"]);
// Said by the row's icon and title already, so the second line keeps only what's worth noticing.
const QUIET = new Set(["Completed", "Sent", "USDC"]);
const SOURCE = { card: "Card", wallet: "Wallet" } as const;

export function toActivity(dto: ActivityDto): ActivityItem {
  const status = dto.source ? SOURCE[dto.source] : QUIET.has(dto.detail) ? "" : dto.detail;
  return {
    id: dto.id,
    kind: dto.kind,
    icon: ACTIVITY_ICONS[dto.kind] ?? "swap",
    title: dto.title,
    detail: [status, clockTime(dto.createdAt)].filter(Boolean).join(" · "),
    status: dto.detail,
    pending: dto.detail === "Processing" || dto.detail === "Sending",
    failed: dto.detail.startsWith("Failed"),
    amount: dto.amount ? toMoney(dto.amount) : undefined,
    incoming: INCOMING.has(dto.kind),
    href: dto.href ?? undefined,
    txHash: dto.txHash ?? undefined,
    txUrl: dto.txHash ? txUrl(dto.txHash) : undefined,
    source: dto.source ?? undefined,
    createdAt: dto.createdAt,
  };
}
