import { api } from "@/api/client";
import { unregisterPush } from "@/services/devices";
import { track } from "@/lib/observability/analytics";

// Deletes the Basquet account (the backend refuses while money or open orders remain). Push is removed first, while the token still works.
export function useDeleteAccount() {
  return async () => {
    await unregisterPush().catch(() => undefined);
    await api("/me", { method: "DELETE", body: { confirm: true } });
    track("account_deleted");
  };
}
