import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toPost } from "@/api/mappers";
import type { PageDto, PostDto, ProfileDto } from "@/api/types";
import type { Post } from "@/types/social";
import { useCurrentUser } from "./session";

const NO_POSTS: Post[] = [];

const posts = (path: string) => async () => (await api<PageDto<PostDto>>(path)).posts.map(toPost);

const feedQuery = (scope: "everyone" | "following") => ({ queryKey: ["feed", scope], queryFn: posts(`/feed?scope=${scope}`) });
const basketPostsQuery = (basketId: string) => ({ queryKey: ["posts", "basket", basketId], queryFn: posts(`/baskets/${encodeURIComponent(basketId)}/posts`) });
const userPostsQuery = (handle: string) => ({ queryKey: ["posts", "user", handle], queryFn: posts(`/users/${encodeURIComponent(handle)}/posts`), enabled: !!handle });

export function useFeed(scope: "everyone" | "following" = "everyone"): Post[] {
  return useQuery(feedQuery(scope)).data ?? NO_POSTS;
}

// The Pending hooks are true until the first answer arrives, so a screen can tell "still loading" from "nothing here".
export function useFeedPending(scope: "everyone" | "following" = "everyone") {
  return useQuery(feedQuery(scope)).isPending;
}

export function useBasketPosts(basketId: string): Post[] {
  return useQuery(basketPostsQuery(basketId)).data ?? NO_POSTS;
}

export function useBasketPostsPending(basketId: string) {
  return useQuery(basketPostsQuery(basketId)).isPending;
}

export function useUserPosts(handle: string): Post[] {
  return useQuery(userPostsQuery(handle)).data ?? NO_POSTS;
}

export function useUserPostsPending(handle: string) {
  return useQuery(userPostsQuery(handle)).isPending;
}

const profileQuery = (handle: string) => ({ queryKey: ["profile", handle], queryFn: () => api<ProfileDto>(`/users/${encodeURIComponent(handle)}`), enabled: !!handle });

export function useProfile(handle: string) {
  return useQuery(profileQuery(handle)).data;
}

// No such person (or the request failed for good), so the profile says so instead of loading forever.
export function useProfileMissing(handle: string) {
  return useQuery(profileQuery(handle)).isError;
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
    const { post } = await api<{ post: { id: string } }>("/posts", { method: "POST", body: { action, subject: { type: "basket", id: basketId }, body, orderId } });
    await client.invalidateQueries({ queryKey: ["feed"] });
    await client.invalidateQueries({ queryKey: ["posts"] });
    return post;
  };
}
