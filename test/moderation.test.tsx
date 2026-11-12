import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, renderHook, screen } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { Alert } from "react-native";
import { api } from "@/api/client";
import { PostCard } from "@/components/social/PostCard";
import { blockedQuery, useReportPost, useSetBlocked } from "@/services/moderation";
import type { Post } from "@/types/social";
import { renderWithData } from "./render";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })}>{children}</QueryClientProvider>;
const post = (handle: string): Post => ({ id: "p1", author: { name: "Leo Park", handle }, time: "now", action: "Bought", subject: { type: "basket", id: "chip-kings", name: "Chip Kings" }, body: "Adding weekly.", reactions: [] });

beforeEach(() => {
  mockApi.mockReset();
  mockApi.mockImplementation(async (path: string) => (path === "/me" ? { user: { id: "u1", name: "Nia", handle: "nia", cash: "0" } } : path === "/me/following" ? { people: [] } : { baskets: [] }));
});

describe("report and block", () => {
  it("reports a post and blocks or unblocks a person", async () => {
    const report = (await renderHook(() => useReportPost(), { wrapper })).result.current;
    await report("p1");
    expect(mockApi).toHaveBeenCalledWith("/posts/p1/report", { method: "POST", body: {} });
    const setBlocked = (await renderHook(() => useSetBlocked(), { wrapper })).result.current;
    await setBlocked("leowatches", true);
    expect(mockApi).toHaveBeenCalledWith("/users/leowatches/block", { method: "PUT" });
    await setBlocked("leowatches", false);
    expect(mockApi).toHaveBeenCalledWith("/users/leowatches/block", { method: "DELETE" });
  });

  it("treats a missing blocked list as nobody", async () => {
    mockApi.mockRejectedValueOnce({ status: 404 });
    await expect(blockedQuery.queryFn()).resolves.toEqual([]);
  });

  it("opens report and block when you press and hold someone else's post, and nothing on your own", async () => {
    const alert = jest.spyOn(Alert, "alert").mockImplementation(() => undefined);
    await renderWithData(<PostCard post={post("leowatches")} />);
    fireEvent(await screen.findByText("Leo Park"), "longPress");
    expect(alert).toHaveBeenCalledWith("Post options", undefined, expect.arrayContaining([expect.objectContaining({ text: "Report post" }), expect.objectContaining({ text: "Block @leowatches" })]));
    alert.mockClear();
    await renderWithData(<PostCard post={post("nia")} />);
    expect(screen.queryByRole("button", { name: "Post options" })).toBeNull();
    expect(alert).not.toHaveBeenCalled();
  });
});
