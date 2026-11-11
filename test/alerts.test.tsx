import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { api } from "@/api/client";
import { meQuery, useSetAlerts } from "@/services/session";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

describe("price-move alerts", () => {
  it("turns them off at once and rolls back when the server refuses", async () => {
    const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
    client.setQueryData(meQuery.queryKey, { handle: "nia", alerts: true });
    const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    const setAlerts = (await renderHook(() => useSetAlerts(), { wrapper })).result.current;

    mockApi.mockResolvedValueOnce({ user: {} });
    await setAlerts(false);
    expect(mockApi).toHaveBeenCalledWith("/me", { method: "PATCH", body: { alerts: false } });
    expect(client.getQueryData(meQuery.queryKey)).toMatchObject({ alerts: false });

    mockApi.mockRejectedValueOnce(new Error("nope"));
    await expect(setAlerts(true)).rejects.toThrow("nope");
    expect(client.getQueryData(meQuery.queryKey)).toMatchObject({ alerts: false });
  });
});
