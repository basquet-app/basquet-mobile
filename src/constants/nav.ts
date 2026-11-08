import type { IconName } from "./icons";

// The phone tab bar, keyed by route name: the web MOBILE_TABS plus Notifications (the app sends push notifications).
export const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Home", icon: "home" },
  baskets: { label: "Baskets", icon: "basket" },
  feed: { label: "Feed", icon: "users" },
  ask: { label: "Ask", icon: "sparkle" },
  leaderboard: { label: "Leaderboard", icon: "trophy" },
  notifications: { label: "Notifications", icon: "bell" },
};
