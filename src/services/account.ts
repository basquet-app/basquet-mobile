import { api } from "@/api/client";
import { forgetPush } from "@/services/devices";
import { track } from "@/lib/observability/analytics";

// Deletes the Basquet account (the backend refuses while money or open orders remain). Deleting removes this phone's push registration too; a refused deletion leaves it in place.
export function useDeleteAccount() {
  return async () => {
    await api("/me", { method: "DELETE", body: { confirm: true } });
    forgetPush();
    track("account_deleted");
  };
}
