import type { IconName } from "@/constants/icons";

// The kinds of notice you can switch off, saved to your account; the key is what the backend calls each one.
export type NotificationKind = "gifts" | "recurring" | "social" | "drift";
// The master switch: off means nothing reaches the phone at all, saved to the account like the others.
export type NotificationPrefKey = NotificationKind | "all";
export type NotificationPref = { key: NotificationKind; icon: IconName; title: string; detail: string };

export const NOTIFICATION_PREFS: NotificationPref[] = [
  { key: "drift", icon: "swap", title: "Off target", detail: "A basket you own drifts 5% or more from its weights" },
  { key: "gifts", icon: "gift", title: "Gifts", detail: "When you get a gift, or one you sent is claimed or returned" },
  { key: "recurring", icon: "repeat", title: "Recurring buys", detail: "Each time a scheduled buy goes through" },
  { key: "social", icon: "users", title: "Followers and reactions", detail: "When someone follows you or reacts to your post" },
];
