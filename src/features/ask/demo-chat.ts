import type { AskMessage } from "@/types/ask";

// Development demo only (the dev sign-in account): a sample conversation so Ask can be shown without an Anthropic key.
export const DEMO_CHAT: AskMessage[] = [
  { id: "demo-u1", role: "user", paragraphs: ["Is Moonshots or Big Tech riskier?"] },
  {
    id: "demo-a1",
    role: "assistant",
    takeaway: "Moonshots swings a lot more. Big Tech is steadier because it spreads your money across six giants.",
    points: ["Moonshots: 3 stocks, SpaceX is 40%", "Big Tech: 6 stocks, none above 18%", "Both are buyable from $5"],
    paragraphs: ["Moonshots moved about twice as much as Big Tech since August. If you want growth but sleep well, a mix of both works."],
    compare: ["moonshots", "big-tech"],
  },
  { id: "demo-u2", role: "user", paragraphs: ["How should I start with $100 a month?"] },
  {
    id: "demo-a2",
    role: "assistant",
    takeaway: "Split it: $25 a week into Big Tech builds a steady base, and you can add Moonshots once you're comfortable.",
    paragraphs: ["Weekly buys smooth out the price you pay. You can pause or change the amount any time."],
    plan: { basketId: "big-tech", amount: 25, cadence: "weekly" },
  },
];
