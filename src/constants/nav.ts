import type { IconName } from "./icons";

// The phone tab bar, keyed by route name. Leaderboard is parked for later; Notifications is a tab because the app sends push notifications; Ask lives in the header.
export const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Home", icon: "home" },
  baskets: { label: "Baskets", icon: "basket" },
  portfolio: { label: "Portfolio", icon: "pie" },
  feed: { label: "Feed", icon: "users" },
  notifications: { label: "Notifications", icon: "bell" },
};
