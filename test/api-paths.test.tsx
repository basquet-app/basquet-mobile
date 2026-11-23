import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { api } from "@/api/client";
import { useCancelGift } from "@/services/gifts";
import { useReportPerson, useReportPost } from "@/services/moderation";

jest.mock("@/api/client", () => ({ api: jest.fn(async () => ({})) }));
const mockApi = api as jest.MockedFunction<typeof api>;

const client = new QueryClient();
const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;

describe("path parameters in API calls", () => {
  it("are URL-encoded, so a code, id or handle can't reach another route", async () => {
    await (await renderHook(() => useCancelGift(), { wrapper })).result.current("../me?x=1");
    await (await renderHook(() => useReportPost())).result.current("p/1#x");
    await (await renderHook(() => useReportPerson())).result.current("ana/../admin");
    expect(mockApi.mock.calls.map((call) => call[0])).toEqual(["/gifts/..%2Fme%3Fx%3D1", "/posts/p%2F1%23x/report", "/users/ana%2F..%2Fadmin/report"]);
  });
});
