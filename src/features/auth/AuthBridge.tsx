import { useEmbeddedEthereumWallet, usePrivy } from "@/lib/privy";
import { useEffect, useRef } from "react";
import { api, setTokenGetter } from "@/api/client";
import { queryClient } from "@/api/query-client";
import { setObservedUser } from "@/lib/observability/identity";
import { Sentry } from "@/lib/observability/sentry";
import { ensureWallet } from "./ensure-wallet";
import { useForegroundRefresh } from "./useForegroundRefresh";

// Connects Privy to the API client: requests carry a fresh token, the wallet is set up once per sign-in, and signing out clears cached data.
export function AuthBridge() {
  const { user, getAccessToken } = usePrivy();
  const userId = user?.id;
  const { create } = useEmbeddedEthereumWallet();
  const done = useRef<string | null>(null);
  useEffect(() => {
    setTokenGetter(getAccessToken);
  }, [getAccessToken]);
  useForegroundRefresh(userId);
  useEffect(() => {
    setObservedUser(userId);
    if (!userId) {
      done.current = null;
      queryClient.clear();
      return;
    }
    // Once per account per launch, so a re-render can never start a second create.
    if (done.current === userId) return;
    done.current = userId;
    // Then look for USDC sent straight to the wallet, so the balance is right when the app opens.
    ensureWallet(() => create())
      .then(() => api<{ credited: string }>("/me/wallet/refresh", { method: "POST" }))
      .then(({ credited }) => (Number(credited) > 0 ? queryClient.invalidateQueries() : undefined))
      .catch((error: unknown) => {
        done.current = null;
        Sentry.captureException(error, { tags: { where: "ensure-wallet" } });
      });
  }, [userId, create]);
  return null;
}
