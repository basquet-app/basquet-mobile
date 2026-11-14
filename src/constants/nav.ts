import type { IconName } from "./icons";

// The phone tab bar, keyed by route name. Leaderboard is parked for later; Notifications is a tab because the app sends push notifications; Ask lives in the header.
// signedIn tabs are left out for guests, who have no portfolio or notifications.
export const TABS: Record<string, { label: string; icon: IconName; signedIn?: boolean }> = {
  index: { label: "Home", icon: "home" },
  baskets: { label: "Baskets", icon: "basket" },
  portfolio: { label: "Portfolio", icon: "pie", signedIn: true },
  feed: { label: "Feed", icon: "users" },
  notifications: { label: "Notifications", icon: "bell", signedIn: true },
};
