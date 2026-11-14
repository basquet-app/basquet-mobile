import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { errorCode, errorStatus } from "@/api/optional";

// A Coinbase Onramp link that sends USDC on Base to your wallet; null when the backend has no on-ramp (keys unset or not deployed).
export async function onrampUrl(amount: number): Promise<string | null> {
  try {
    return (await api<{ url: string }>("/onramp/session", { method: "POST", body: { amount: amount.toFixed(2) } })).url;
  } catch (error) {
    if (errorCode(error) === "onramp_unavailable" || errorStatus(error) === 404) return null;
    throw error;
  }
}

// What the card checkout accepts right now (Coinbase's trial caps each purchase); null until known, and the backend checks anyway.
export function useCardLimit() {
  return useQuery({ queryKey: ["onramp-limits"], queryFn: () => api<{ available: boolean; maxUsd: number }>("/onramp/limits"), staleTime: 5 * 60_000 }).data?.maxUsd ?? null;
}
