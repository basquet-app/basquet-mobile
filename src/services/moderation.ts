import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { apiOr } from "@/api/optional";
import type { Person } from "@/types/person";

const NONE: string[] = [];

export const blockedQuery = {
  queryKey: ["blocked"],
  queryFn: async () => (await apiOr<{ people: Person[] }>("/me/blocked", { people: [] })).people.map((p) => p.handle),
};

// Handles of people you blocked.
export function useBlocked(): string[] {
  return useQuery(blockedQuery).data ?? NONE;
}

// Flags a post for review; reporting the same post twice is harmless.
export function useReportPost() {
  return (postId: string) => api(`/posts/${encodeURIComponent(postId)}/report`, { method: "POST", body: {} });
}

// Flags someone's profile (name, photo or behaviour) for review; reporting twice is harmless.
export function useReportPerson() {
  return (handle: string) => api(`/users/${encodeURIComponent(handle)}/report`, { method: "POST", body: {} });
}

// Blocking hides each other's posts and unfollows both ways, so every list that shows people or posts reloads.
export function useSetBlocked() {
  const client = useQueryClient();
  return async (handle: string, blocked: boolean) => {
    await api(`/users/${encodeURIComponent(handle)}/block`, { method: blocked ? "PUT" : "DELETE" });
    for (const key of ["blocked", "feed", "posts", "following", "profile"]) client.invalidateQueries({ queryKey: [key] });
  };
}
