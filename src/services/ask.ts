import { api } from "@/api/client";
import type { AskReplyDto } from "@/api/types";
import type { AskMessage } from "@/types/ask";

// The backend takes at most 20 turns; older ones drop off the front.
const MAX_TURNS = 20;

// What a message said, as plain text the model can read back.
const contentOf = (m: AskMessage) => [m.takeaway, ...(m.points ?? []), ...m.paragraphs].filter(Boolean).join("\n");

export function toAskTurns(messages: AskMessage[]) {
  return messages.slice(-MAX_TURNS).map((m) => ({ role: m.role, content: contentOf(m) }));
}

export function toAskMessage(reply: AskReplyDto, id: string): AskMessage {
  return { id, role: "assistant", takeaway: reply.takeaway || undefined, points: reply.points, paragraphs: reply.paragraphs, compare: reply.compare, plan: reply.plan };
}

// Sends the conversation (ending with your question) and returns Ask's reply.
export async function askQuestion(messages: AskMessage[]): Promise<AskMessage> {
  const { reply } = await api<{ reply: AskReplyDto }>("/ask", { method: "POST", body: { messages: toAskTurns(messages) } });
  return toAskMessage(reply, `a-${Date.now()}`);
}
