import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { errorStatus } from "@/api/optional";
import { ASK_CHATS_KEY, askChatsQuery, askQuestion, deleteAskChat, openAskChat } from "@/services/ask";
import { DEV_SIGN_IN_AS } from "@/constants/env";
import { GUEST_MODE_ONLY } from "@/lib/privy";
import type { AskMessage } from "@/types/ask";
import { DEMO_CHAT } from "./demo-chat";

type Thread = { chatId?: string; messages: AskMessage[] };

const note = (text: string): AskMessage => ({ id: `a-${Date.now()}`, role: "assistant", paragraphs: [text] });

function failureNote(error: unknown, inSavedChat: boolean) {
  const status = errorStatus(error) ?? 0;
  if (status === 404 && inSavedChat) return note("This chat was deleted. Start a new chat to keep asking.");
  // Ask isn't set up (503) or not deployed yet (404): say so plainly instead of an error.
  if (status === 404 || status === 503) return note("Ask isn’t available right now. Try again later.");
  if (status === 429) return note("That’s a lot of questions at once. Wait a minute and ask again.");
  return note("Couldn’t reach Ask. Check your connection and try again.");
}

// The open conversation with Ask, and your saved chats. Each answered question is saved to its chat by POST /ask.
export function useChat() {
  const client = useQueryClient();
  const recent = useQuery(askChatsQuery).data ?? [];
  // The dev demo account opens on a sample conversation; everyone else starts empty.
  const [thread, setThread] = useState<Thread>({ messages: GUEST_MODE_ONLY && DEV_SIGN_IN_AS ? DEMO_CHAT : [] });
  const [busy, setBusy] = useState<"thinking" | "opening" | null>(null);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const history = [...thread.messages, { id: `u-${Date.now()}`, role: "user" as const, paragraphs: [question] }];
    setThread({ chatId: thread.chatId, messages: history });
    setBusy("thinking");
    try {
      const { message, chatId } = await askQuestion(history, thread.chatId);
      setThread({ chatId: chatId ?? thread.chatId, messages: [...history, message] });
      client.invalidateQueries({ queryKey: ASK_CHATS_KEY });
    } catch (error) {
      setThread({ chatId: thread.chatId, messages: [...history, failureNote(error, !!thread.chatId)] });
    } finally {
      setBusy(null);
    }
  }

  async function open(id: string) {
    if (busy) return;
    setBusy("opening");
    try {
      setThread({ chatId: id, messages: await openAskChat(id) });
    } catch {
      client.invalidateQueries({ queryKey: ASK_CHATS_KEY });
    } finally {
      setBusy(null);
    }
  }

  async function remove(id: string) {
    await deleteAskChat(id);
    if (thread.chatId === id) setThread({ messages: [] });
    client.invalidateQueries({ queryKey: ASK_CHATS_KEY });
  }

  return { messages: thread.messages, thinking: busy === "thinking", opening: busy === "opening", recent, send, open, remove, reset: () => setThread({ messages: [] }) };
}
