import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { PRIVY_SIGNER_ID } from "@/constants/env";
import { useSigners } from "@/lib/privy";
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
  return async () => {
    if (!me?.walletAddress) throw new Error("no_wallet");
    await addSigners({ address: me.walletAddress, signers: [{ signerId: PRIVY_SIGNER_ID, policyIds: [] }] });
    await api("/me/wallet/sync", { method: "POST" });
    await client.invalidateQueries({ queryKey: ["me"] });
  };
}
