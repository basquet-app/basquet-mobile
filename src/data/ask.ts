export type AskPlan = { basketId: string; amount: number; cadence: string; firstBuy: string };

export type AskMessage = {
  id: string;
  role: "user" | "assistant";
  /** Assistant answers lead with one bold sentence, then a few points; paragraphs become the "Show more" detail. */
  takeaway?: string;
  points?: string[];
  paragraphs: string[];
  /** A recurring buy Ask proposes, shown as a card the user can confirm. */
  plan?: AskPlan;
  /** Basket ids to show side by side under the reply. */
  compare?: [string, string];
};

export type RecentChat = { id: string; title: string; when: string };

// The open chat first, then earlier ones; picking an earlier one starts it fresh.
export const ASK_RECENT: RecentChat[] = [
  { id: "c1", title: "Chip Kings vs Big Tech Seven", when: "Now" },
  { id: "c2", title: "Is AI Picks & Shovels too risky?", when: "Yesterday" },
  { id: "c3", title: "How do gifts work?", when: "Mon" },
  { id: "c4", title: "Explain tokenized stocks", when: "Nov 2" },
];

export const ASK_SUGGESTIONS = ["What’s inside Big Tech Seven?", "Show my returns this month", "Explain tokenized stocks"];

export const ASK_HISTORY: AskMessage[] = [
  { id: "m1", role: "user", paragraphs: ["How is Chip Kings different from Big Tech Seven?"] },
  {
    id: "m2",
    role: "assistant",
    takeaway: "Chip Kings returned more over the past year, but it swung about twice as hard.",
    points: ["Chip Kings holds only chip makers, so it moves with one industry.", "Big Tech Seven spreads across phones, search, cloud, social and cars."],
    compare: ["chip-kings", "big-tech-seven"],
    paragraphs: [
      "A basket that holds one industry tends to move more on that industry’s news, in both directions. Big Tech Seven’s seven companies earn money in different ways, so a bad month for one is often softened by the others.",
      "Swings are measured from daily moves over the past year. Past returns don’t predict future ones.",
    ],
  },
  { id: "m3", role: "user", paragraphs: ["Set up $10 a week into Big Tech Seven"] },
  {
    id: "m4",
    role: "assistant",
    paragraphs: ["Here’s the plan you asked for. Review it, and the first buy goes through on Monday."],
    plan: { basketId: "big-tech-seven", amount: 10, cadence: "every Monday", firstBuy: "Mon, Nov 10" },
  },
];

export function dummyReply(question: string): AskMessage {
  return {
    id: `a-${Date.now()}`,
    role: "assistant",
    paragraphs: [`Good question. Here’s a short take on “${question}”: this is placeholder data until Ask is connected to the real model.`],
  };
}

// Quick follow-ups under the latest answer (Figma Ask).
export const ASK_FOLLOW_UPS = ["Compare with Big Tech Seven", "What’s inside?", "Set up $10 weekly"];
