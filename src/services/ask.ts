import { api } from "@/api/client";
import type { AskChatDto, AskChatSummaryDto, AskReplyDto, AskSavedMessageDto } from "@/api/types";
import type { AskMessage } from "@/types/ask";

// The backend takes at most 20 turns; older ones drop off the front.
const MAX_TURNS = 20;

export const ASK_CHATS_KEY = ["ask-chats"];

// What a message said, as plain text the model can read back.
const contentOf = (m: AskMessage) => [m.takeaway, ...(m.points ?? []), ...m.paragraphs].filter(Boolean).join("\n");

export function toAskTurns(messages: AskMessage[]) {
  return messages.slice(-MAX_TURNS).map((m) => ({ role: m.role, content: contentOf(m) }));
}

export function toAskMessage(reply: AskReplyDto, id: string): AskMessage {
  return { id, role: "assistant", takeaway: reply.takeaway || undefined, points: reply.points, paragraphs: reply.paragraphs, compare: reply.compare, plan: reply.plan };
}

// A saved message back into what the thread draws: a question's text, or the answer as it first arrived.
function fromSaved(m: AskSavedMessageDto, index: number): AskMessage {
  const id = `${m.role === "user" ? "u" : "a"}-saved-${index}`;
  return "text" in m.content ? { id, role: m.role, paragraphs: [m.content.text] } : toAskMessage(m.content, id);
}

// Sends the conversation (ending with your question). With a chatId the answer is saved to that chat; without one a new
// chat is saved and its id comes back (null if saving failed).
export async function askQuestion(messages: AskMessage[], chatId?: string) {
  const body = { messages: toAskTurns(messages), ...(chatId ? { chatId } : {}) };
  const res = await api<{ reply: AskReplyDto; chatId?: string | null }>("/ask", { method: "POST", body });
  return { message: toAskMessage(res.reply, `a-${Date.now()}`), chatId: res.chatId ?? undefined };
}

// Your saved chats, newest first (the first page is plenty for a phone).
export const askChatsQuery = {
  queryKey: ASK_CHATS_KEY,
  queryFn: async () => (await api<{ chats: AskChatSummaryDto[] }>("/ask/chats")).chats,
};

export async function openAskChat(id: string) {
  const chat = await api<AskChatDto>(`/ask/chats/${encodeURIComponent(id)}`);
  return chat.messages.map(fromSaved);
}

export const deleteAskChat = (id: string) => api<void>(`/ask/chats/${encodeURIComponent(id)}`, { method: "DELETE" });
