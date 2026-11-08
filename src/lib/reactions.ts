import type { Reaction } from "@/types/social";

export function toggleReaction(list: Reaction[], emoji: string, label: string): Reaction[] {
  const existing = list.find((r) => r.emoji === emoji);
  if (!existing) return [...list, { emoji, label, count: 1, mine: true }];
  return list
    .map((r) => (r.emoji === emoji ? { ...r, mine: !r.mine, count: r.count + (r.mine ? -1 : 1) } : r))
    .filter((r) => r.count > 0);
}

export function totalReactions(list: Reaction[]) {
  return list.reduce((sum, r) => sum + r.count, 0);
}
