import { FOLLOWING, LEADERBOARD_STATS, LEADERS } from "@/data/social";
import { BASKETS } from "@/data/baskets";
import type { Leader } from "@/types/social";

// Leaderboard is parked (not routed), so it stays on local data for now; the backend has GET /leaderboard when it returns.

function withBasket(leader: Leader): Leader {
  const basket = BASKETS.find((b) => b.name === leader.basketName);
  return basket ? { ...leader, basketId: basket.id, items: basket.allocation.slice(0, 3), holders: basket.holders } : leader;
}

export function listLeaders(): Leader[] {
  return LEADERS.filter((l) => l.rank <= 6).map(withBasket);
}

export function getLeaderboardStats() {
  return LEADERBOARD_STATS;
}

export function getMyRank(handle: string): Leader | undefined {
  const mine = LEADERS.find((l) => l.handle === handle);
  return mine ? withBasket(mine) : undefined;
}

export function listAroundMe(handle: string): Leader[] {
  const mine = LEADERS.find((l) => l.handle === handle);
  if (!mine) return [];
  return LEADERS.filter((l) => Math.abs(l.rank - mine.rank) <= 1).map(withBasket);
}

export function listFollowingLeaders(handle: string): Leader[] {
  return LEADERS.filter((l) => l.handle === handle || FOLLOWING.includes(l.handle)).map(withBasket);
}
