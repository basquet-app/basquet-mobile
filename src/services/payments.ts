import { simulateRequest } from "@/lib/simulate";

// Dummy rule so the decline path can be tried: banks refuse single deposits above this
export const DEMO_DECLINE_ABOVE = 1000;

export async function requestDeposit(amount: number): Promise<{ ok: boolean }> {
  await simulateRequest();
  return { ok: amount <= DEMO_DECLINE_ABOVE };
}
