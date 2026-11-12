import { useState } from "react";
import { errorStatus } from "@/api/optional";
import { askQuestion } from "@/services/ask";
import { DEV_SIGN_IN_AS } from "@/constants/env";
import { GUEST_MODE_ONLY } from "@/lib/privy";
import type { AskMessage } from "@/types/ask";
import { DEMO_CHAT } from "./demo-chat";

// Ask isn't set up (503) or not deployed yet (404): say so plainly instead of an error.
const UNAVAILABLE = [404, 503];

const note = (text: string): AskMessage => ({ id: `a-${Date.now()}`, role: "assistant", paragraphs: [text] });

// The open conversation with Ask; each question sends the whole chat so follow-ups make sense.
export function useChat() {
  // The dev demo account opens on a sample conversation; everyone else starts empty.
  const [messages, setMessages] = useState<AskMessage[]>(GUEST_MODE_ONLY && DEV_SIGN_IN_AS ? DEMO_CHAT : []);
  const [thinking, setThinking] = useState(false);

  async function send(text: string) {
    const question = text.trim();
    if (!question || thinking) return;
    const next = [...messages, { id: `u-${Date.now()}`, role: "user" as const, paragraphs: [question] }];
    setMessages(next);
    setThinking(true);
    try {
      const reply = await askQuestion(next);
      setMessages((m) => [...m, reply]);
    } catch (error) {
      const unavailable = UNAVAILABLE.includes(errorStatus(error) ?? 0);
      setMessages((m) => [...m, note(unavailable ? "Ask isn’t available right now. Try again later." : "Couldn’t reach Ask. Check your connection and try again.")]);
    } finally {
      setThinking(false);
    }
  }

  return { messages, thinking, send, reset: () => setMessages([]) };
}
