import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react-native";
import type { ReactElement } from "react";
import { ToastContext } from "@/components/toasts/toast-context";

export const toast = jest.fn();

// Each test gets its own cache, so one test's data never leaks into the next.
export function renderWithData(ui: ReactElement) {
  // gcTime Infinity schedules no cleanup timers, so Jest can exit when the tests finish.
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { gcTime: Infinity } } });
  return render(
    <QueryClientProvider client={client}>
      <ToastContext.Provider value={toast}>{ui}</ToastContext.Provider>
    </QueryClientProvider>,
  );
}
