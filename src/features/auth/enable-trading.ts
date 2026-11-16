import { api } from "@/api/client";
import type { MeDto } from "@/api/types";
import { PRIVY_POLICY_IDS, PRIVY_SIGNER_ID } from "@/constants/env";
import { track } from "@/lib/observability/analytics";

type AddSigners = (input: { address: string; signers: { signerId: string; policyIds: string[] }[] }) => Promise<unknown>;

// Right after the wallet is ready, adds Basquet's key so the backend can place the trades people ask for (and their recurring
// buys) with no extra screen; the key is limited by the Privy policy to swaps on the Aerodrome routers and capped USDC sends.
// Nothing to do when trades are simulated (no signer) or the key is already on. If it fails, the Turn on trading screen is the
// fallback the next time someone buys.
export async function enableTrading(me: MeDto | undefined, addSigners: AddSigners) {
  if (!PRIVY_SIGNER_ID || !me?.walletAddress || me.walletDelegated) return me;
  await addSigners({ address: me.walletAddress, signers: [{ signerId: PRIVY_SIGNER_ID, policyIds: PRIVY_POLICY_IDS }] });
  track("trading_on_automatic");
  return (await api<{ user: MeDto }>("/me/wallet/sync", { method: "POST" })).user;
}
