import type { IconName } from "@/constants/icons";

export type IntroPoint = { icon: IconName; title: string; detail: string };
export type IntroStep = { title: string; points: IntroPoint[] };

// The two "how it works" steps after the sign-in step. Only things the app really does.
export const INTRO_STEPS: IntroStep[] = [
  {
    title: "One buy, many stocks",
    points: [
      { icon: "pie", title: "Buy a basket", detail: "One amount, split across its stocks by weight. From $5." },
      { icon: "repeat", title: "Make it a habit", detail: "Repeat a buy every week or month." },
      { icon: "swap", title: "Keep it on target", detail: "Rebalance when a basket drifts. Only the difference trades." },
    ],
  },
  {
    title: "Better with people",
    points: [
      { icon: "gift", title: "Gift a basket", detail: "Send one by link, username or email." },
      { icon: "users", title: "Follow what others buy", detail: "See real trades from the people you follow." },
      { icon: "copy", title: "Build your own", detail: "Pick the stocks and weights, or copy a basket you like." },
    ],
  },
];
