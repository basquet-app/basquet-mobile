import { useSyncExternalStore } from "react";
import { ME } from "@/data/people";
import { basketPreview } from "@/lib/post-preview";
import type { Post } from "@/types/social";
import { getBasket } from "./catalog";

// Trades you make this session, shared to Feed with an optional note; in memory until the API exists.
let posts: Post[] = [];
const listeners = new Set<() => void>();

export function shareTrade({ basketId, action, body }: { basketId: string; action: "Bought" | "Sold"; body: string }) {
  const basket = getBasket(basketId);
  if (!basket) return;
  const post: Post = {
    id: `mine-${Date.now()}`,
    author: ME,
    time: "now",
    action,
    subject: { type: "basket", id: basket.id, name: basket.name },
    preview: basketPreview(basket),
    body,
    reactions: [],
  };
  posts = [post, ...posts];
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useMyPosts() {
  return useSyncExternalStore(subscribe, () => posts);
}
