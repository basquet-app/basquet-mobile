import { api, ApiError } from "@/api/client";
import type { MeDto } from "@/api/types";

type Create = () => Promise<unknown>;

const sync = async () => (await api<{ user: MeDto }>("/me/wallet/sync", { method: "POST" })).user;
const noWallet = (e: unknown) => e instanceof ApiError && e.code === "no_wallet";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// A wallet made a moment ago can take a few seconds to show on Privy's servers (which the backend reads), so after creating
// one the sync is retried, a second apart, before giving up. Without this the wallet existed in Privy but never reached our
// database, and trading was never switched on.
const RETRIES = 10;
async function syncAfterCreate(): Promise<MeDto> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await sync();
    } catch (e) {
      if (!noWallet(e) || attempt >= RETRIES) throw e;
      await wait(1000);
    }
  }
}

// One embedded wallet per account: the backend reads Privy's own record, and a wallet is made only when Privy has none.
// If the create fails (Privy refuses a second wallet, or one appeared meanwhile) the sync still runs before giving up.
export async function ensureWallet(create: Create): Promise<MeDto> {
  try {
    return await sync();
  } catch (e) {
    if (!noWallet(e)) throw e;
  }
  try {
    await create();
  } catch (e) {
    return syncAfterCreate().catch(() => Promise.reject(e));
  }
  return syncAfterCreate();
}
