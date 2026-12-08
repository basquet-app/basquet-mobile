import { clearDeliveredPush } from "@/lib/push";
import { usePrivy } from "@/lib/privy";
import { unregisterPush } from "@/services/devices";

// Removes this phone's push token while the session can still authenticate, then signs out of Privy.
export function useSignOut() {
  const { logout } = usePrivy();
  return async () => {
    try {
      await unregisterPush();
    } catch {
      // An offline registration expires on the server. Its payload contains only a generic inbox reminder.
      console.info("Push registration could not be revoked before sign-out.");
    }
    await clearDeliveredPush().catch(() => console.info("Could not clear delivered notifications."));
    await logout();
  };
}
