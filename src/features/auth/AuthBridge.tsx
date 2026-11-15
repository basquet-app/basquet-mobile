import { useEmbeddedEthereumWallet, usePrivy } from "@/lib/privy";
import { useEffect } from "react";
import { api, setTokenGetter } from "@/api/client";
import { queryClient } from "@/api/query-client";
import { setObservedUser } from "@/lib/observability/identity";
import { Sentry } from "@/lib/observability/sentry";
import { useForegroundRefresh } from "./useForegroundRefresh";

// Connects Privy to the API client: requests carry a fresh token, the wallet is synced once per sign-in, and signing out clears cached data.
export function AuthBridge() {
  const { user, getAccessToken } = usePrivy();
  const userId = user?.id;
  const { create } = useEmbeddedEthereumWallet();
  const hasWallet = !!user?.linked_accounts?.some((a) => a.type === "wallet");
  useEffect(() => {
    setTokenGetter(getAccessToken);
  }, [getAccessToken]);
  useForegroundRefresh(userId);
  useEffect(() => {
    setObservedUser(userId);
    if (!userId) {
      queryClient.clear();
      return;
    }
    // The backend reads the embedded wallet from Privy itself; a failure here only delays trading, so it's not fatal.
    // Then look for USDC sent straight to the wallet, so the balance is right when the app opens.
    api("/me/wallet/sync", { method: "POST" })
      .then(() => api<{ credited: string }>("/me/wallet/refresh", { method: "POST" }))
      .then(({ credited }) => (Number(credited) > 0 ? queryClient.invalidateQueries() : undefined))
      .catch(() => undefined);
  }, [userId]);
  useEffect(() => {
    // Privy makes the wallet at sign-in when it can; this covers anyone it missed, since without one nobody can add funds or trade.
    if (!userId || hasWallet) return;
    create()
      .then(() => api("/me/wallet/sync", { method: "POST" }))
      .catch((error: unknown) => Sentry.captureException(error, { tags: { where: "create-wallet" } }));
  }, [userId, hasWallet, create]);
  return null;
}
