export { SUPPORT_EMAIL } from "./env";
export const RANGES = ["1M", "6M", "1Y", "ALL"] as const;
export const HIDDEN_AMOUNT = "******";

export const ASK_NOTE = "Ask can be wrong. Not financial advice.";

// Shown in place of the trade button until the person approves Basquet's key on their wallet.
export const TRADING_OFF = {
  action: "Turn on trading",
  detail: "A one-time approval so we can place the trades you ask for. The wallet stays yours.",
  failed: "Couldn’t turn on trading. Try again.",
  noWallet: "Your wallet is still being set up. Try again in a moment.",
};
