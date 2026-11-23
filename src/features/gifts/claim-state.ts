import type { GiftDto } from "@/api/types";

export type ClaimState = "missing" | "claimed" | "gone" | "yours" | "someone-else" | "guest" | "ready";

// What a gift link should offer the person holding it. Pure, so the rules are tested apart from the screen.
export function claimState(gift: GiftDto | null | undefined, me: { handle: string } | null): ClaimState {
  if (!gift) return "missing";
  if (gift.status === "claimed") return "claimed";
  if (gift.status !== "pending") return "gone";
  if (!me) return "guest";
  if (gift.from?.handle === me.handle) return "yours";
  if (gift.to && gift.to.handle !== me.handle) return "someone-else";
  return "ready";
}

// Why a gift can no longer be claimed, in the words the web gift page uses.
export const GONE: Record<string, string> = {
  expired: "It wasn’t claimed in 30 days, so the money went back to the sender.",
  cancelled: "It couldn’t be delivered, so the money went back to the sender.",
  declined: "It was returned to the sender.",
};
