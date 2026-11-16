import { api } from "@/api/client";

// Adds or removes your reaction on a post; the backend keeps one per person per emoji.
export const saveReaction = (postId: string, emoji: string, on: boolean) =>
  api(`/posts/${postId}/reactions/${encodeURIComponent(emoji)}`, { method: on ? "PUT" : "DELETE" });
