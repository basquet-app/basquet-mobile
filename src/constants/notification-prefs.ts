import type { IconName } from "@/constants/icons";

export type NotificationPref = {
  key: string;
  icon: IconName;
  title: string;
  detail: string;
  /** One-line version for the Notifications side column. */
  short: string;
  on: boolean;
};

// What people can be told about; shared by Settings and the Notifications side column.
export const NOTIFICATION_PREFS: NotificationPref[] = [
  { key: "gifts", icon: "gift", title: "Gifts", detail: "When a gift is claimed or comes back to you", short: "Claimed or returned to you", on: true },
  { key: "buys", icon: "repeat", title: "Recurring buys", detail: "Each time a scheduled buy goes through", short: "Each scheduled buy", on: true },
  { key: "moves", icon: "trend-up", title: "Big price moves", detail: "When a basket you own moves 3% in a day", short: "Your baskets moving 3% in a day", on: true },
  { key: "social", icon: "users", title: "Copies and followers", detail: "When someone copies your basket or follows you", short: "Copies of your baskets, new followers", on: true },
];
