import { api, ApiError } from "@/api/client";

type Create = () => Promise<unknown>;

const sync = () => api("/me/wallet/sync", { method: "POST" });
const noWallet = (e: unknown) => e instanceof ApiError && e.code === "no_wallet";

// One embedded wallet per account: the backend reads Privy's own record, and a wallet is made only when Privy has none.
// If the create fails (Privy refuses a second wallet, or one appeared meanwhile) the sync runs once more before giving up.
export async function ensureWallet(create: Create) {
  try {
    return await sync();
  } catch (e) {
    if (!noWallet(e)) throw e;
  }
  try {
    await create();
  } catch (e) {
    return sync().catch(() => Promise.reject(e));
  }
  return sync();
}
