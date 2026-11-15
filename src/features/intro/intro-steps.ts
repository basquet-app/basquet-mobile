import type { IconName } from "@/constants/icons";

export type IntroPoint = { icon: IconName; title: string; detail: string };
export type IntroStep = { title: string; points: IntroPoint[] };

// The two "how it works" steps after the sign-in step. Only things the app really does.
export const INTRO_STEPS: IntroStep[] = [
  {
    title: "Invest a little, often",
    points: [
      { icon: "pie", title: "Start with $5", detail: "One amount, split across every stock in the basket." },
      { icon: "repeat", title: "Put it on repeat", detail: "Buy the same basket every week or month." },
      { icon: "swap", title: "Stay on target", detail: "When the weights drift, rebalance in a tap." },
    ],
  },
  {
    title: "Better with friends",
    points: [
      { icon: "gift", title: "Gift stocks", detail: "Send a basket by link, username or email." },
      { icon: "users", title: "See what friends buy", detail: "Real trades from people you follow, ready to copy." },
      { icon: "copy", title: "Make your own basket", detail: "Pick the stocks, set the weights, share it." },
    ],
  },
];
