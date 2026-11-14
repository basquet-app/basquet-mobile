import type { Gift, ReceivedGift, SentGift } from "@/types/gift";
import { AMA, LEO, ROHAN } from "./people";

export const GIFTS: Gift[] = [
  { code: "nia-25", from: "niabuilds", amount: 25, basketId: "chip-kings", basketName: "Chip Kings", message: "Happy birthday! Your first basket is on me.", status: "ready" },
  { code: "used-gift", from: "niabuilds", amount: 25, basketId: "chip-kings", basketName: "Chip Kings", status: "claimed" },
];

export const SENT_GIFTS: SentGift[] = [
  { id: "s1", code: "leo-25", to: LEO, amount: 25, basketName: "Chip Kings", status: "pending", when: "Yesterday", expiresIn: "29 days" },
  { id: "s2", code: "ama-10", to: AMA, amount: 10, basketName: "Coffee & Code", status: "claimed", when: "Oct 28", value: 10.84 },
];

export const RECEIVED_GIFTS: ReceivedGift[] = [
  { id: "r1", from: ROHAN, amount: 50, basketName: "AI Picks & Shovels", status: "ready", when: "2 days ago", message: "Welcome to Basquet! Start with the picks and shovels." },
  { id: "r2", from: LEO, amount: 10, basketName: "Streaming Wars", status: "claimed", when: "Oct 12", value: 11.21 },
];
