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
      "A basket is a small group of stocks around one idea, like chip makers or big tech. Each stock has a weight, which is the share of every dollar that goes into it.",
      "When you buy a basket, your money is split across its stocks by those weights in one go. You own the tokens directly, not a share of a fund.",
      "Anyone can build a basket and share it. We make the curated baskets. Community baskets are made by people like you.",
    ],
  },
  {
    id: "tokenized",
    icon: "globe",
    title: "Tokenized stocks on Base",
    summary: "Stocks as tokens on a public network",
    paragraphs: [
      "A tokenized stock is a token that follows the price of one share and is backed by the real share. It isn't the share itself, so it may not come with rights like voting.",
      "Basquet uses tokenized stocks on Base, a network built by Coinbase. Your tokens sit in a wallet that's yours, set up when you sign in. We only move them for trades you confirm.",
      "These tokens are only offered to eligible people outside the US, so we ask where you live before your first buy.",
    ],
  },
  {
    id: "buying",
    icon: "plus",
    title: "How buying works",
    summary: "Pick an amount and it's split for you",
    paragraphs: [
      "Choose a basket and an amount, from $5. Confirm, and we buy each stock in the basket by its weight, paid from your balance.",
      "It takes a few seconds to confirm on Base. You'll see the basket in Portfolio, and get a notification, when it's done.",
      "Selling works the same way in reverse. The stocks are sold by weight and the cash goes back to your balance.",
    ],
  },
  {
    id: "fees",
    icon: "zap",
    title: "Fees",
    summary: "No network fees. Makers earn 0.5%",
    paragraphs: [
      "Every transaction on Base has a small network fee, called gas. We pay it for you, so buys, sells, gifts and rebalances have no network fees.",
      "Baskets made by other people carry a 0.5% creator fee on buys, paid to the person who made the basket. It comes out of the amount you buy, and you see it before you confirm. Basquet’s own baskets and your own have none, and selling or rebalancing never has one.",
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
      "A basket built around one industry tends to swing more than one spread across many. The swing tag on each basket shows how much it has moved day to day.",
      "Only put in money you can leave invested, even if it goes down. Basquet and Ask explain how things work. They don't give financial advice.",
    ],
  },
  {
    id: "recurring",
    icon: "repeat",
    title: "Recurring buys",
    summary: "The same amount, every week or month",
    paragraphs: [
      "A recurring buy puts the same amount into a basket every week or every month, paid from your balance.",
      "Buying on a schedule spreads the price you pay over time, so you don't have to pick a moment. Pause or cancel any time from Portfolio.",
    ],
  },
  {
    id: "rebalance",
    icon: "swap",
    title: "Rebalancing",
    summary: "Back to the target weights",
    paragraphs: [
      "Prices move, so over time your basket drifts from its weights: a stock that rose takes up more of it, one that fell takes up less. The basket page shows how far yours is off target.",
      "Rebalance sells a little of what grew and buys what fell, inside that basket, to get back to the target. No network fees. Nothing rebalances on its own, and we let you know when a basket is 5% or more off.",
      "When a maker changes a basket's weights, people who hold it get a note and choose whether to move to the new weights or keep their mix.",
    ],
  },
  {
    id: "gifting",
    icon: "gift",
    title: "Gifting",
    summary: "Send a basket to a friend",
    paragraphs: [
      "Send any basket as a gift from $5, to someone's @username or as a link anyone can claim. The money is set aside from your balance when you send it.",
      "When they claim it, the basket is bought for them. If nobody claims it in 30 days, the money comes back to you.",
    ],
  },
];

export const findLesson = (id: string) => LESSONS.find((l) => l.id === id);
