import { FOLLOWING, LEADERBOARD_STATS, LEADERS, POSTS } from "@/data/social";
import { FRIENDS_HOLDING } from "@/data/friends";
import { STOCKS } from "@/data/stocks";
import { basketPreview } from "@/lib/post-preview";
import { stockColor } from "@/lib/stock-color";
import { getBasket, getBasketByName } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";
import type { Person } from "@/types/person";
import type { Leader, Post, PostSubject, SubjectPreview } from "@/types/social";

function previewFor(subject: PostSubject): SubjectPreview | undefined {
  if (subject.type === "basket") {
    const basket = getBasket(subject.id);
    return basket ? basketPreview(basket) : undefined;
  }
  const stock = STOCKS[subject.id];
  if (!stock) return undefined;
  return {
    caption: `Stock · ${stock.ticker}`,
    returnPct: stock.change,
    period: "Today",
    items: [{ label: stock.ticker, weight: 1, color: stockColor(stock.ticker) }],
  };
}

export function listPosts(): Post[] {
  return POSTS.map((post) => ({ ...post, preview: previewFor(post.subject) }));
}

export function listPostsFor(basketId: string): Post[] {
  return listPosts().filter((post) => post.subject.type === "basket" && post.subject.id === basketId);
}

// Attach the leader's basket (id + top holdings) so views can link and show logos.
function withBasket(leader: Leader): Leader {
  const basket = getBasketByName(leader.basketName);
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

// The current user plus whoever sits one place above and below them.
export function listAroundMe(handle: string): Leader[] {
  const mine = LEADERS.find((l) => l.handle === handle);
  if (!mine) return [];
  return LEADERS.filter((l) => Math.abs(l.rank - mine.rank) <= 1).map(withBasket);
}

// People the current user follows, and the user themself, in rank order.
export function listFollowingLeaders(handle: string): Leader[] {
  return LEADERS.filter((l) => l.handle === handle || FOLLOWING.includes(l.handle)).map(withBasket);
}

// A few people who hold the basket, for the empty basket feed; picked deterministically per basket.
export function listHolders(basketId: string, count = 4) {
  const start = basketId.length % LEADERS.length;
  return [...LEADERS.slice(start), ...LEADERS.slice(0, start)].slice(0, count).map(({ name, handle }) => ({ name, handle }));
}

// Friends (people you follow) who hold a basket, for the social line on basket cards.
export function friendsHolding(basketId: string) {
  return FRIENDS_HOLDING[basketId] ?? [];
}

// Baskets a person holds, from the same dummy social graph as friendsHolding.
export function listBasketIdsHeldBy(handle: string): string[] {
  return Object.keys(FRIENDS_HOLDING).filter((id) => FRIENDS_HOLDING[id]?.some((p) => p.handle === handle));
}

const MINUTES = { m: 1, h: 60, d: 1440, w: 10080 } as const;

// "5h" or "2d" as minutes ago, so trades can be ordered newest first.
function ageMinutes(time: string) {
  const n = Number.parseInt(time, 10);
  return n * (MINUTES[time.slice(-1) as keyof typeof MINUTES] ?? 1);
}

// The latest basket buys and copies by other people, newest first, for Live on Home (each can be copied).
export function listLiveTrades(limit = 4): Post[] {
  const me = getCurrentUser().handle;
  return listPosts()
    .filter((p) => p.author.handle !== me && p.subject.type === "basket" && p.action !== "Sold")
    .sort((a, b) => ageMinutes(a.time) - ageMinutes(b.time))
    .slice(0, limit);
}

// Everyone the app knows, once each: post authors and friends who hold baskets.
function listPeople(): Person[] {
  const people = [...listPosts().map((p) => p.author), ...Object.values(FRIENDS_HOLDING).flat()];
  return people.filter((p, i) => people.findIndex((q) => q.handle === p.handle) === i);
}

// The people behind the given handles (you follow), in the order given.
export function listPeopleByHandle(handles: string[]): Person[] {
  const people = listPeople();
  return handles.flatMap((h) => people.filter((p) => p.handle === h));
}

export function getPerson(handle: string): Person | undefined {
  return listPeople().find((p) => p.handle === handle);
}

export function listPostsBy(handle: string): Post[] {
  return listPosts().filter((p) => p.author.handle === handle);
}
