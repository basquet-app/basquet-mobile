import type { IconName } from "@/constants/icons";

// How a post's action looks: buys in lime, sells in red, copies in grey; the verb colour and the avatar badge.
export const POST_ACTIONS: Record<string, { icon: IconName; ink: string; badge: string; badgeInk: string }> = {
  Bought: { icon: "plus", ink: "text-lime", badge: "bg-lime", badgeInk: "text-on-lime" },
  Sold: { icon: "minus", ink: "text-down", badge: "bg-down", badgeInk: "text-on-lime" },
  Copied: { icon: "copy", ink: "text-ink-2", badge: "bg-ink-2", badgeInk: "text-on-lime" },
};
