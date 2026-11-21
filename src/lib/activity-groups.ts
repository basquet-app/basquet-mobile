import type { ActivityItem, ActivityKind } from "@/types/portfolio";
import { MONTHS } from "./time-ago";

export type ActivityFilter = "All" | "Buys" | "Sells" | "Gifts" | "Deposits" | "Withdrawals";

// Rebalances are both a sell and a buy, so they only show under All.
const FILTER_KINDS: Record<Exclude<ActivityFilter, "All">, ActivityKind[]> = {
  Buys: ["buy"],
  Sells: ["sell"],
  Gifts: ["gift_sent", "gift_received", "gift_claimed"],
  Deposits: ["deposit"],
  Withdrawals: ["withdrawal"],
};

export const ACTIVITY_FILTERS: ActivityFilter[] = ["All", "Buys", "Sells", "Gifts", "Deposits", "Withdrawals"];

export const matchesFilter = (item: ActivityItem, filter: ActivityFilter) => filter === "All" || FILTER_KINDS[filter].includes(item.kind);

// "2:14 PM" in the device's time zone.
export function clockTime(iso: string) {
  const d = new Date(iso);
  const h = d.getHours() % 12 || 12;
  return `${h}:${String(d.getMinutes()).padStart(2, "0")} ${d.getHours() < 12 ? "AM" : "PM"}`;
}

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

// "Today", "Yesterday", "Nov 18", or "Nov 18, 2025" for an earlier year.
export function dayLabel(iso: string, now = new Date()) {
  const d = new Date(iso);
  if (sameDay(d, now)) return "Today";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (sameDay(d, yesterday)) return "Yesterday";
  const day = `${MONTHS[d.getMonth()]} ${d.getDate()}`;
  return d.getFullYear() === now.getFullYear() ? day : `${day}, ${d.getFullYear()}`;
}

// "Nov 21, 2:14 PM" for a detail row.
export const dateTime = (iso: string, now = new Date()) => {
  const d = new Date(iso);
  const year = d.getFullYear() === now.getFullYear() ? "" : `, ${d.getFullYear()}`;
  return `${MONTHS[d.getMonth()]} ${d.getDate()}${year}, ${clockTime(iso)}`;
};

// Newest-first items into day groups, keeping their order.
export function groupByDay(items: ActivityItem[], now = new Date()) {
  const groups: { label: string; items: ActivityItem[] }[] = [];
  for (const item of items) {
    const label = dayLabel(item.createdAt, now);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }
  return groups;
}
