import { usePrivy } from "@privy-io/expo";
import { unregisterPush } from "@/services/devices";

// Removes this phone's push token while the session can still authenticate, then signs out of Privy.
export function useSignOut() {
  const { logout } = usePrivy();
  return async () => {
    await unregisterPush().catch(() => undefined);
    await logout();
  };
}
