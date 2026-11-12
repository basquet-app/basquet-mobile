export const SUPPORT_EMAIL = "help@basquet.app";
export const STATUS_HOST = "status.basquet.app";
export const RANGES = ["1M", "6M", "1Y", "ALL"] as const;
export const HIDDEN_AMOUNT = "******";

export const ASK_NOTE = "Ask can be wrong. Not financial advice.";
// Starter questions on the empty Ask screen (the web shows the same three).
export const ASK_SUGGESTIONS = ["What’s inside Big Tech?", "How do gifts work?", "Explain tokenized stocks"];

// Shown in place of the trade button until the person approves Basquet's key on their wallet.
export const TRADING_OFF = {
  action: "Turn on trading",
  detail: "One-time approval so Basquet can place the trades you ask for. You stay the owner of your wallet.",
  failed: "Couldn’t turn on trading. Try again.",
  noWallet: "Your wallet is still being set up. Try again in a moment.",
};
