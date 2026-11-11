import { usePrivy } from "@privy-io/expo";
import { useEffect } from "react";
import { api, setTokenGetter } from "@/api/client";
import { queryClient } from "@/api/query-client";
import { setObservedUser } from "@/lib/observability/identity";

// Connects Privy to the API client: requests carry a fresh token, the wallet is synced once per sign-in, and signing out clears cached data.
export function AuthBridge() {
  const { user, getAccessToken } = usePrivy();
  const userId = user?.id;
  useEffect(() => {
    setTokenGetter(getAccessToken);
  }, [getAccessToken]);
  useEffect(() => {
    setObservedUser(userId);
    if (!userId) {
      queryClient.clear();
      return;
    }
    // The backend reads the embedded wallet from Privy itself; a failure here only delays trading, so it's not fatal.
    api("/me/wallet/sync", { method: "POST" }).catch(() => undefined);
  }, [userId]);
  return null;
}
