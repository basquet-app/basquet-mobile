import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { BasketDto } from "@/api/types";

const NONE: string[] = [];

export const bookmarksQuery = { queryKey: ["bookmarks"], queryFn: async () => (await api<{ baskets: BasketDto[] }>("/me/bookmarks")).baskets.map((b) => b.id) };

// Ids of baskets you saved, newest first.
export function useBookmarks(): string[] {
  return useQuery(bookmarksQuery).data ?? NONE;
}

// Save or unsave; updates straight away and rolls back on failure. Resolves to whether it's now saved.
export function useToggleBookmark() {
  const client = useQueryClient();
  return async (basketId: string) => {
    const before = client.getQueryData<string[]>(bookmarksQuery.queryKey) ?? [];
    const saved = before.includes(basketId);
    client.setQueryData(bookmarksQuery.queryKey, saved ? before.filter((id) => id !== basketId) : [basketId, ...before]);
    try {
      await api(`/baskets/${encodeURIComponent(basketId)}/bookmark`, { method: saved ? "DELETE" : "PUT" });
    } catch (error) {
      client.setQueryData(bookmarksQuery.queryKey, before);
      throw error;
    }
    return !saved;
  };
}
