import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { MeDto } from "@/api/types";
import { PRIVY_SIGNER_ID } from "@/constants/env";
import { addBasquetKey } from "@/features/auth/enable-trading";
import { track } from "@/lib/observability/analytics";
import { Sentry } from "@/lib/observability/sentry";
import { useSigners } from "@/lib/privy";
import { useMe } from "./session";

// Real trades need the person's approval first. Only asked when a signer is configured (trades aren't simulated).
export function useTradingOff() {
  const me = useMe();
  return !!PRIVY_SIGNER_ID && !!me && !me.walletDelegated;
}

// What Allow trading does once the person approves: adds Basquet's key (or finds it already there) and waits for Privy to
// confirm it, then refreshes the account. Nothing adds the key without this approval.
export function useTurnOnTrading() {
  const { addSigners } = useSigners();
  const me = useMe();
  const client = useQueryClient();
  return async () => {
    // A wallet Privy made that hasn't reached our records yet is read in now, instead of saying it's still being set up.
    const address = me?.walletAddress ?? (await api<{ user: MeDto }>("/me/wallet/sync", { method: "POST" }).then((r) => r.user.walletAddress).catch(() => null));
    if (!address) throw new Error("no_wallet");
    track("trading_on_started");
    try {
      await addBasquetKey(address, addSigners);
    } catch (error) {
      track("trading_on_failed");
      Sentry.captureException(error, { tags: { where: "turn-on-trading" } });
      throw error;
    }
    track("trading_on_succeeded");
    await client.invalidateQueries({ queryKey: ["me"] });
  };
}
