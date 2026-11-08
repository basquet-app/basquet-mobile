import { useState } from "react";
import { ASK_HISTORY, dummyReply, type AskMessage } from "@/data/ask";
import { simulateRequest } from "@/lib/simulate";

// Local chat state with a fake model reply until Ask is wired to the API.
export function useChat() {
  const [messages, setMessages] = useState<AskMessage[]>(ASK_HISTORY);
  const [thinking, setThinking] = useState(false);

  async function send(text: string) {
    const question = text.trim();
    if (!question || thinking) return;
    setMessages((m) => [...m, { id: `u-${Date.now()}`, role: "user", paragraphs: [question] }]);
    setThinking(true);
    await simulateRequest(900);
    setMessages((m) => [...m, dummyReply(question)]);
    setThinking(false);
  }

  return { messages, thinking, send, reset: () => setMessages([]) };
}
