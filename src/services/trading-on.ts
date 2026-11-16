import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { MeDto } from "@/api/types";
import { PRIVY_POLICY_IDS, PRIVY_SIGNER_ID } from "@/constants/env";
import { track } from "@/lib/observability/analytics";
import { Sentry } from "@/lib/observability/sentry";
import { useSigners } from "@/lib/privy";
import { useRef } from "react";
import { useMe } from "./session";

// Real trades need the person's approval first. Only asked when a signer is configured (trades aren't simulated).
export function useTradingOff() {
  const me = useMe();
  return !!PRIVY_SIGNER_ID && !!me && !me.walletDelegated;
}

// Adds Basquet's key to the wallet as a signer, then has the backend re-read the wallet from Privy.
export function useTurnOnTrading() {
  const { addSigners } = useSigners();
  const me = useMe();
  const client = useQueryClient();
  // Once the key is on the wallet, a retry only repeats the backend sync.
  const added = useRef(false);
  return async () => {
    // A wallet Privy made that hasn't reached our records yet is read in now, instead of saying it's still being set up.
    const address = me?.walletAddress ?? (await api<{ user: MeDto }>("/me/wallet/sync", { method: "POST" }).then((r) => r.user.walletAddress).catch(() => null));
    if (!address) throw new Error("no_wallet");
    track("trading_on_started");
    try {
      if (!added.current) await addSigners({ address, signers: [{ signerId: PRIVY_SIGNER_ID, policyIds: PRIVY_POLICY_IDS }] });
      added.current = true;
      await api("/me/wallet/sync", { method: "POST" });
    } catch (error) {
      const step = added.current ? "wallet_sync" : "add_signer";
      track("trading_on_failed", { step });
      if (!added.current) Sentry.captureException(error, { tags: { step } });
      throw error;
    }
    track("trading_on_succeeded");
    await client.invalidateQueries({ queryKey: ["me"] });
  };
}
