import type { Leader, LeaderboardStats, Post } from "@/types/social";
import { AMA, LEO, ME, PRIYA, ROHAN } from "./people";

export const POSTS: Post[] = [
  { id: "p1", author: ME, time: "2h", action: "Bought", subject: { type: "basket", id: "chip-kings", name: "Chip Kings" }, body: "Every AI model trains on these chips: NVIDIA’s processors and Micron’s memory. Adding $25 a week until the cycle turns.", reactions: [{ emoji: "🔥", count: 24, mine: true, label: "Fire" }, { emoji: "🧠", count: 9, label: "Big brain" }, { emoji: "💎", count: 3, label: "Diamond hands" }] },
  { id: "p2", author: LEO, time: "5h", action: "Copied", subject: { type: "basket", id: "coffee-and-code", name: "Coffee & Code" }, body: "Cloud plus coffee is the most honest thesis I’ve read all week. Copied it at $10.", reactions: [{ emoji: "🔥", count: 11, label: "Fire" }, { emoji: "🧠", count: 4, label: "Big brain" }] },
  { id: "p3", author: AMA, time: "1d", action: "Bought", subject: { type: "stock", id: "TSLA", name: "Tesla" }, body: "Small position, long horizon. Batteries get cheaper every year and someone has to make them.", reactions: [{ emoji: "🔥", count: 7, label: "Fire" }, { emoji: "💎", count: 2, label: "Diamond hands" }] },
  { id: "p4", author: ROHAN, time: "2d", action: "Sold", subject: { type: "basket", id: "chip-kings", name: "Chip Kings" }, body: "Took half off after the run. Still holding the rest for the next data-centre cycle.", reactions: [{ emoji: "🧠", count: 6, label: "Big brain" }, { emoji: "🔥", count: 2, label: "Fire" }] },
  { id: "p6", author: PRIYA, time: "6h", action: "Bought", subject: { type: "basket", id: "fintech-rails", name: "Fintech Rails" }, body: "Every payment I make goes through one of these. Felt silly not to own a slice.", reactions: [{ emoji: "🧠", count: 8, label: "Big brain" }, { emoji: "🔥", count: 3, label: "Fire" }] },
  { id: "p5", author: LEO, time: "3d", action: "Bought", subject: { type: "basket", id: "big-tech-seven", name: "Big Tech Seven" }, body: "Boring on purpose. This is the base everything else sits on.", reactions: [{ emoji: "💎", count: 5, label: "Diamond hands" }] },
];

export const LEADERS: Leader[] = [
  { rank: 1, name: "Sofia Reyes", handle: "sofiainvests", basketName: "AI Picks & Shovels", returnPct: 64.2, rankChange: 0 },
  { rank: 2, name: "Rohan Mehta", handle: "rohanbuys", basketName: "AI Picks & Shovels", returnPct: 51.8, rankChange: 1 },
  { rank: 3, name: "Kenji Sato", handle: "kenjisato", basketName: "Fintech Rails", returnPct: 39.5, rankChange: -1 },
  { rank: 4, name: "Ama Mensah", handle: "amabuilds", basketName: "Green Grid", returnPct: 31.2, rankChange: 2 },
  { rank: 5, name: "Leo Park", handle: "leowatches", basketName: "Streaming Wars", returnPct: 27.9, rankChange: 0 },
  { rank: 6, name: "Priya Nair", handle: "priyanair", basketName: "Big Tech Seven", returnPct: 24.6, rankChange: -2 },
  { rank: 13, name: "Marcus Lee", handle: "marcusinvests", basketName: "Fintech Rails", returnPct: 19.3, rankChange: 1 },
  { rank: 14, name: "Nia Okafor", handle: "niabuilds", basketName: "Chip Kings", returnPct: 18.7, rankChange: 3 },
  { rank: 15, name: "Zoe Chen", handle: "zoebuys", basketName: "Green Grid", returnPct: 18.1, rankChange: -1 },
];

// Handles the current user follows, for the Following tab on the leaderboard.
export const FOLLOWING = ["rohanbuys", "amabuilds", "leowatches", "sofiainvests"];

export const LEADERBOARD_STATS: LeaderboardStats = { investors: 1277, baskets: 255 };
