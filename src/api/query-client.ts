import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { ApiError, setErrorListener } from "@/api/client";
import { Sentry } from "@/lib/observability/sentry";
import { GEO_KEY, blockedLocation } from "@/services/geo";

// 4xx answers are expected (not found, not eligible); only crashes, dropped connections and server errors are worth an alert.
// A failed request is seen twice (by the request itself, then by the query that made it); it's reported once.
const seen = new WeakSet<object>();
const CONNECTION_LOST = /offline|connection was lost|request has been canceled|Network request failed/i;

function report(error: unknown, request?: string) {
  if (typeof error === "object" && error) {
    if (seen.has(error)) return;
    seen.add(error);
  }
  // The location gate said no: switch the whole app to the "not available here" screen.
  const blocked = blockedLocation(error);
  if (blocked) queryClient.setQueryData(GEO_KEY, blocked);
  if (error instanceof ApiError && error.status < 500) return;
  // Being offline or losing signal is expected on a phone; the offline screen handles it, so it isn't an error worth an alert.
  if (error instanceof Error && CONNECTION_LOST.test(error.message)) return;
  Sentry.captureException(error, request ? { tags: { api: request } } : undefined);
}

// Data stays fresh for a minute, so moving between tabs doesn't refetch everything.
export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
  queryCache: new QueryCache({ onError: (error) => report(error) }),
  mutationCache: new MutationCache({ onError: (error) => report(error) }),
});

// Writes call the API directly, not through a query, so the request itself reports too.
setErrorListener(report);
