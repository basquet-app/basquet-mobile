import type { IconName } from "./icons";

// The phone tab bar, keyed by route name. Leaderboard is parked for later; Notifications is a tab because the app sends push notifications.
export const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Home", icon: "home" },
  baskets: { label: "Baskets", icon: "basket" },
  feed: { label: "Feed", icon: "users" },
  ask: { label: "Ask", icon: "sparkle" },
  notifications: { label: "Notifications", icon: "bell" },
};
