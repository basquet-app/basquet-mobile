import { act, renderHook } from "@testing-library/react-native";
import { api } from "@/api/client";
import { useChat } from "@/features/ask/useChat";
import { toAskMessage, toAskTurns } from "@/services/ask";
import type { AskMessage } from "@/types/ask";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const REPLY = { takeaway: "Chip Kings swings harder.", points: ["One industry."], paragraphs: ["Past returns don’t predict future ones."], compare: ["chip-kings", "big-tech-seven"] as [string, string] };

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

  it("adds Ask's reply after your question", async () => {
    mockApi.mockResolvedValue({ reply: REPLY });
    const { result } = await renderHook(() => useChat());
    await act(() => result.current.send("Compare Chip Kings and Big Tech Seven"));
    expect(mockApi).toHaveBeenCalledWith("/ask", { method: "POST", body: { messages: [{ role: "user", content: "Compare Chip Kings and Big Tech Seven" }] } });
    expect(result.current.messages[1]).toMatchObject({ role: "assistant", takeaway: REPLY.takeaway, compare: REPLY.compare });
  });

  it("says Ask isn't available when the backend has no key", async () => {
    mockApi.mockRejectedValue({ status: 503, code: "ask_unavailable" });
    const { result } = await renderHook(() => useChat());
    await act(() => result.current.send("Hi"));
    expect(result.current.messages[1].paragraphs[0]).toMatch(/^Ask isn’t available right now/);
    expect(result.current.thinking).toBe(false);
  });
});
