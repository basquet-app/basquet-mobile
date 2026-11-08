import type { IconName } from "./icons";

export type PaymentMethodId = "apple-pay" | "card" | "usdc" | "balance";

export type PaymentMethod = {
  id: PaymentMethodId;
  title: string;
  detail: string;
  icon?: IconName;
  cta: string;
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "apple-pay", title: "Apple Pay", detail: "Instant · No fee from Basquet", cta: "with Apple Pay" },
  { id: "card", title: "Debit card", detail: "Visa or Mastercard", icon: "card", cta: "with card" },
  { id: "usdc", title: "USDC on Base", detail: "Send from any wallet", icon: "wallet", cta: "in USDC" },
];
