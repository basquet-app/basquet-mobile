import type { IconName } from "@/constants/icons";

// The kinds of notice you can switch off, saved to your account; the key is what the backend calls each one.
export type NotificationKind = "gifts" | "recurring" | "social" | "drift";
export type NotificationPref = { key: NotificationKind; icon: IconName; title: string; detail: string };

export const NOTIFICATION_PREFS: NotificationPref[] = [
  { key: "drift", icon: "swap", title: "Rebalance alerts", detail: "When a basket you own is 5% or more off its target" },
  { key: "gifts", icon: "gift", title: "Gifts", detail: "When a gift is claimed or comes back to you" },
  { key: "recurring", icon: "repeat", title: "Recurring buys", detail: "Each time a scheduled buy goes through" },
  { key: "social", icon: "users", title: "Copies and followers", detail: "When someone copies your basket or follows you" },
];
