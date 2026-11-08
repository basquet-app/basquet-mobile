import type { IconName } from "./icons";

// The phone tab bar, keyed by route name; same tabs and icons as the web MOBILE_TABS.
export const TABS: Record<string, { label: string; icon: IconName }> = {
  index: { label: "Home", icon: "home" },
  baskets: { label: "Baskets", icon: "basket" },
  feed: { label: "Feed", icon: "users" },
  ask: { label: "Ask", icon: "sparkle" },
  leaderboard: { label: "Leaderboard", icon: "trophy" },
};
