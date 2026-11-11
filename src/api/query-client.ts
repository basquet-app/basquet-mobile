import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/api/client";
import { Sentry } from "@/lib/observability/sentry";

// 4xx answers are expected (not found, not eligible); only crashes and server errors are worth an alert.
function report(error: unknown) {
  if (error instanceof ApiError && error.status < 500) return;
  Sentry.captureException(error);
}

// Data stays fresh for a minute, so moving between tabs doesn't refetch everything.
export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
  queryCache: new QueryCache({ onError: report }),
  mutationCache: new MutationCache({ onError: report }),
});
