import { api } from "@/api/client";
import type { MeDto } from "@/api/types";
import { PRIVY_POLICY_ID, PRIVY_SIGNER_ID } from "@/constants/env";
import { track } from "@/lib/observability/analytics";

type AddSigners = (input: { address: string; signers: { signerId: string; policyIds: string[] }[] }) => Promise<unknown>;

const sync = async () => (await api<{ user: MeDto }>("/me/wallet/sync", { method: "POST" })).user;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Privy can take a few seconds to show a newly added key on its servers (which the backend reads), so the sync is retried,
// a second apart, until the wallet reads as delegated. Resolves with the latest account either way.
export async function syncUntilDelegated(tries = 10): Promise<MeDto> {
  let me = await sync();
  for (let attempt = 1; !me.walletDelegated && attempt < tries; attempt++) {
    await wait(1000);
    me = await sync();
  }
  return me;
}

// Basquet's key as the signer to add, always with its trading policy: a build missing either id would add a key that can do
// anything from the wallet, so it refuses before asking Privy.
export function basquetSigner(signerId = PRIVY_SIGNER_ID, policyId = PRIVY_POLICY_ID) {
  if (!signerId || !policyId) throw new Error("trading_policy_missing");
  return { signerId, policyIds: [policyId] };
}

// Adds Basquet's key with its policy. A key that is already on the wallet (an earlier try that Privy hadn't shown yet) is fine:
// the confirming sync decides, so a refused second add doesn't stop trading from switching on.
export async function addBasquetKey(address: string, addSigners: AddSigners) {
  const signer = basquetSigner();
  const added = await addSigners({ address, signers: [signer] }).then(
    () => true,
    (error: unknown) => error,
  );
  const me = await syncUntilDelegated();
  if (!me.walletDelegated) throw added === true ? new Error("trading_not_confirmed") : added;
  return me;
}

// Right after the wallet is ready, adds Basquet's key so the backend can place the trades people ask for (and their recurring
// buys) with no extra screen; the key is limited by the Privy policy to swaps on the Aerodrome routers and capped USDC sends.
// Nothing to do when trades are simulated (no signer) or the key is already on. If it fails, the Turn on trading screen is the
// fallback the next time someone buys.
export async function enableTrading(me: MeDto | undefined, addSigners: AddSigners) {
  if (!PRIVY_SIGNER_ID || !me?.walletAddress || me.walletDelegated) return me;
  const after = await addBasquetKey(me.walletAddress, addSigners);
  track("trading_on_automatic");
  return after;
}
