import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toPost } from "@/api/mappers";
import type { PageDto, PostDto, ProfileDto } from "@/api/types";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";
import { useCurrentUser } from "./session";

const NO_POSTS: Post[] = [];
const NO_PEOPLE: Person[] = [];

const posts = (path: string) => async () => (await api<PageDto<PostDto>>(path)).posts.map(toPost);

export function useFeed(scope: "everyone" | "following" = "everyone"): Post[] {
  return useQuery({ queryKey: ["feed", scope], queryFn: posts(`/feed?scope=${scope}`) }).data ?? NO_POSTS;
}

export function useBasketPosts(basketId: string): Post[] {
  return useQuery({ queryKey: ["posts", "basket", basketId], queryFn: posts(`/baskets/${basketId}/posts`) }).data ?? NO_POSTS;
}

export function useUserPosts(handle: string): Post[] {
  return useQuery({ queryKey: ["posts", "user", handle], queryFn: posts(`/users/${handle}/posts`), enabled: !!handle }).data ?? NO_POSTS;
}

export function useProfile(handle: string) {
  return useQuery({ queryKey: ["profile", handle], queryFn: () => api<ProfileDto>(`/users/${handle}`), enabled: !!handle }).data;
}

// The latest basket buys and copies by other people, newest first, for Live on Home (each can be copied).
export function useLiveTrades(limit = 4): Post[] {
  const me = useCurrentUser().handle;
  return useFeed("everyone")
    .filter((p) => p.author.handle !== me && p.subject.type === "basket" && p.action !== "Sold")
    .slice(0, limit);
}

// Share a filled trade to the feed with your note; Bought and Sold posts must point at the order.
export function useShareTrade() {
  const client = useQueryClient();
  return async ({ basketId, action, body, orderId }: { basketId: string; action: "Bought" | "Sold"; body: string; orderId?: string }) => {
    await api("/posts", { method: "POST", body: { action, subject: { type: "basket", id: basketId }, body, orderId } });
    await client.invalidateQueries({ queryKey: ["feed"] });
    await client.invalidateQueries({ queryKey: ["posts"] });
  };
}

// No endpoint yet for which friends hold a basket or who holds it, so these lines stay hidden.
export const friendsHolding = (_basketId: string): Person[] => NO_PEOPLE;
export const listHolders = (_basketId: string): Person[] => NO_PEOPLE;
