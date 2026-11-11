import type { IconName } from "./icons";

export type Lesson = { id: string; icon: IconName; title: string; summary: string; paragraphs: string[] };

// Short, plain lessons for the Learn screen. Facts only: no advice and no promises about returns.
export const LESSONS: Lesson[] = [
  {
    id: "baskets",
    icon: "basket",
    title: "What a basket is",
    summary: "A few stocks bought together, by weight",
    paragraphs: [
      "A basket is a small group of stocks around one idea, like chip makers or big tech. Each stock has a weight, the share of every dollar that goes into it.",
      "When you buy a basket, your money is split across its stocks by those weights in one go. You own the stocks themselves, not a fund that holds them.",
      "Anyone can build a basket and share it. Curated baskets are made by the Basquet team; community baskets are made by people like you.",
    ],
  },
  {
    id: "tokenized",
    icon: "globe",
    title: "Tokenized stocks on Base",
    summary: "Stocks as tokens on a public network",
    paragraphs: [
      "A tokenized stock is a token that tracks one share's price and is backed by the real share. Basquet uses tokenized stocks on Base, a network built by Coinbase.",
      "Your tokens sit in a wallet that's yours, created when you sign in. Basquet can't move them without your say.",
      "Tokens can trade whenever the network runs, but their prices follow the real stock market.",
    ],
  },
  {
    id: "buying",
    icon: "plus",
    title: "How buying works",
    summary: "Pick an amount, swipe, and it's split for you",
    paragraphs: [
      "Choose a basket and an amount, from $5. Swipe to confirm, and Basquet buys each stock in the basket by its weight using your balance.",
      "It takes a few seconds to settle on Base. You'll see the basket in Portfolio when it's done.",
      "Selling works the same way in reverse: the stocks are sold by weight and the cash goes back to your balance.",
    ],
  },
  {
    id: "fees",
    icon: "zap",
    title: "Fees and gas-free",
    summary: "No network fees to pay yourself",
    paragraphs: [
      "Every transaction on Base has a small network fee, called gas. Basquet pays it for you, so buys, sells and rebalances are gas-free.",
      "Prices come from live market quotes when your order runs. A trade can fill slightly above or below the price you saw, within a set limit.",
    ],
  },
  {
    id: "risks",
    icon: "alert",
    title: "Risks",
    summary: "Stocks can go down as well as up",
    paragraphs: [
      "Stock prices move every day, and a basket can lose value. Past returns don't tell you what will happen next.",
      "A basket built around one industry tends to swing harder than one spread across many. The swing tag on each basket shows how much it has moved day to day.",
      "Only put in money you're comfortable seeing go down. Basquet doesn't give personal financial advice.",
    ],
  },
  {
    id: "recurring",
    icon: "repeat",
    title: "Recurring buys",
    summary: "The same amount, every week or month",
    paragraphs: [
      "A recurring buy puts the same amount into a basket every week or every month, paid from your balance.",
      "Buying on a schedule means you don't have to pick a moment. You can pause or cancel any time from Portfolio.",
    ],
  },
  {
    id: "gifting",
    icon: "gift",
    title: "Gifting",
    summary: "Send a basket to a friend",
    paragraphs: [
      "Send any basket as a gift, to someone's @handle or as a link anyone can claim. The money is set aside from your balance when you send it.",
      "When they claim it, the basket is bought for them. If nobody claims it in 30 days, the money comes back to you.",
    ],
  },
];

export const findLesson = (id: string) => LESSONS.find((l) => l.id === id);
