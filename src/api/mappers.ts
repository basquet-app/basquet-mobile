import type { IconName } from "@/constants/icons";
import { ICON_PATHS } from "@/constants/icons";
import { isToday, shortDay, timeAgo } from "@/lib/time-ago";
import type { Basket } from "@/types/basket";
import type { AppNotification } from "@/types/notification";
import type { Person } from "@/types/person";
import type { ActivityItem, RecurringBuy } from "@/types/portfolio";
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
  sell: "arrow-up",
  rebalance: "swap",
  deposit: "arrow-down-left",
  gift_sent: "gift",
  gift_received: "gift",
  gift_claimed: "gift",
  withdrawal: "arrow-up",
};

export function toActivity(dto: ActivityDto): ActivityItem {
  return {
    id: dto.id,
    icon: ACTIVITY_ICONS[dto.kind] ?? "swap",
    title: dto.title,
    detail: [dto.detail, timeAgo(dto.createdAt)].filter(Boolean).join(" · "),
    amount: dto.amount ? toMoney(dto.amount) : undefined,
    href: dto.href ?? undefined,
    txUrl: dto.txHash ? `https://basescan.org/tx/${dto.txHash}` : undefined,
  };
}
