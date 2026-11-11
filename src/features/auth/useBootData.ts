import { useQueries } from "@tanstack/react-query";
import { basketsQuery, stocksQuery } from "@/services/catalog";
import { bookmarksQuery } from "@/services/bookmarks";
import { followingQuery } from "@/services/follows";
import { notificationsQuery } from "@/services/notifications";
import { portfolioQuery, recurringQuery } from "@/services/portfolio";
import { meQuery } from "@/services/session";
import type { MeDto } from "@/api/types";

// What every tab needs, loaded once after sign-in while the splash is up, so screens open with data instead of blanks.
export function useBootData(signedIn: boolean) {
  const results = useQueries({
    queries: [meQuery, basketsQuery, stocksQuery, portfolioQuery, recurringQuery, followingQuery, bookmarksQuery, notificationsQuery].map((q) => ({ ...q, enabled: signedIn })),
  });
  const me = results[0].data as MeDto | undefined;
  // A failed request still lets the app open; that screen shows its empty state and retries later.
  const ready = !signedIn || results.every((r) => !r.isPending);
  return { ready, me, failed: results[0].isError, retry: () => results.forEach((r) => r.isError && r.refetch()) };
}
