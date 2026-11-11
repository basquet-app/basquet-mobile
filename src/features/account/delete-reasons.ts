import { SUPPORT_EMAIL } from "@/constants/copy";

// What still has to happen before the backend lets an account go, in the words people see.
const REASONS: Record<string, string> = {
  holdings: "Sell your baskets first.",
  cash: `Cash withdrawal isn’t available yet. Email ${SUPPORT_EMAIL} and we’ll help you move your cash out.`,
  pending_orders: "Wait for your open order to finish.",
  pending_gifts: "A gift you sent is still waiting to be claimed or to expire.",
};

export function reasonText(reasons: string[]): string[] {
  return reasons.map((r) => REASONS[r] ?? `Something is still open on your account. Email ${SUPPORT_EMAIL}.`);
}
