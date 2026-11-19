import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { api } from "@/api/client";
import { useChat } from "@/features/ask/useChat";
import { toAskMessage, toAskTurns } from "@/services/ask";
import type { AskMessage } from "@/types/ask";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const REPLY = { takeaway: "Chip Kings swings harder.", points: ["One industry."], paragraphs: ["Past returns don’t predict future ones."], compare: ["chip-kings", "big-tech-seven"] as [string, string] };
const CHAT = "6f1c2a8e-0000-4000-8000-000000000001";

// Saved chats come from GET /ask/chats; everything else goes to the handler the test sets.
function route(onAsk: (path: string, init?: unknown) => unknown) {
  mockApi.mockImplementation(async (path: string, init?: unknown) => (path === "/ask/chats" ? { chats: [] } : (onAsk(path, init) as never)));
}
async function chatHook() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  return (await renderHook(() => useChat(), { wrapper })).result;
}
const askCalls = () => mockApi.mock.calls.filter(([path]) => path === "/ask");

beforeEach(() => mockApi.mockReset());

describe("ask", () => {
  it("sends plain-text turns, at most 20", () => {
    const answer = toAskMessage(REPLY, "a1");
    const turns = toAskTurns([{ id: "u1", role: "user", paragraphs: ["Compare them"] }, answer]);
    expect(turns).toEqual([{ role: "user", content: "Compare them" }, { role: "assistant", content: "Chip Kings swings harder.\nOne industry.\nPast returns don’t predict future ones." }]);
    const many: AskMessage[] = Array.from({ length: 25 }, (_, i) => ({ id: `${i}`, role: "user", paragraphs: [`q${i}`] }));
    expect(toAskTurns(many)).toHaveLength(20);
    expect(toAskTurns(many)[19].content).toBe("q24");
  });

  it("adds Ask's reply after your question, and keeps follow-ups in the chat the backend saved", async () => {
    route(() => ({ reply: REPLY, chatId: CHAT }));
    const result = await chatHook();
    await act(() => result.current.send("Compare Chip Kings and Big Tech Seven"));
    expect(askCalls()[0][1]).toEqual({ method: "POST", body: { messages: [{ role: "user", content: "Compare Chip Kings and Big Tech Seven" }] } });
    expect(result.current.messages[1]).toMatchObject({ role: "assistant", takeaway: REPLY.takeaway, compare: REPLY.compare });
    await act(() => result.current.send("Which is cheaper?"));
    expect(askCalls()[1][1]).toMatchObject({ body: { chatId: CHAT } });
  });

  it("says Ask isn't available when the backend has no key", async () => {
    route(() => Promise.reject({ status: 503, code: "ask_unavailable" }));
    const result = await chatHook();
    await act(() => result.current.send("Hi"));
    expect(result.current.messages[1].paragraphs[0]).toMatch(/^Ask isn’t available right now/);
    expect(result.current.thinking).toBe(false);
  });

  it("opens a saved chat as it was, and says so when it was deleted elsewhere", async () => {
    route((path) =>
      path === `/ask/chats/${CHAT}`
        ? { id: CHAT, title: "Compare", updatedAt: "2026-11-19T08:00:00Z", messages: [{ role: "user", content: { text: "Compare them" }, createdAt: "" }, { role: "assistant", content: REPLY, createdAt: "" }] }
        : Promise.reject({ status: 404 }),
    );
    const result = await chatHook();
    await act(() => result.current.open(CHAT));
    expect(result.current.messages.map((m) => m.role)).toEqual(["user", "assistant"]);
    expect(result.current.messages[1].takeaway).toBe(REPLY.takeaway);
    await act(() => result.current.send("And now?"));
    expect(result.current.messages.at(-1)?.paragraphs[0]).toMatch(/^This chat was deleted/);
  });
});
