import { QueryClient } from "@tanstack/react-query";

// Data stays fresh for a minute, so moving between tabs doesn't refetch everything.
export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});
