import { useState } from "react";
import { useLinkWithOAuth, usePrivy, useUnlinkOAuth } from "@/lib/privy";
import { errorCode, errorStatus } from "@/api/optional";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { atHandle } from "@/lib/identity";
import { useForgetX, useSyncX, useXHandle } from "@/services/x";
import { SettingsRow } from "./SettingsRow";

const reason = (e: unknown) =>
  errorStatus(e) === 404 ? "Connecting X isn’t available yet." : errorCode(e) === "x_not_linked" ? "X didn’t finish linking. Try again." : e instanceof Error ? e.message : undefined;

// Connect X through Privy's sign-in with X, then have the backend sync the handle; once connected it can be disconnected the same way.
export function XAccountRow() {
  const toast = useToast();
  const { user } = usePrivy();
  const { link, state } = useLinkWithOAuth();
  const xHandle = useXHandle();
  const sync = useSyncX();
  const forget = useForgetX();
  const { unlinkOAuth } = useUnlinkOAuth();
  const [busy, setBusy] = useState(false);
  // Already linked in Privy (say, from another device) means only the sync is missing.
  const account = user?.linked_accounts.find((a) => a.type === "twitter_oauth");
  const linked = !!account;
  async function connect() {
    try {
      if (!linked) await link({ provider: "twitter" });
      const handle = await sync();
      toast({ kind: "ok", title: handle ? `Connected ${atHandle(handle)}` : "X connected" });
    } catch (e) {
      toast({ kind: "err", title: "Couldn’t connect X", description: reason(e) });
    }
  }
  async function disconnect() {
    setBusy(true);
    try {
      if (account && "subject" in account) await unlinkOAuth({ provider: "twitter", subject: String(account.subject) });
      await forget();
      toast({ kind: "ok", title: "X disconnected" });
    } catch (e) {
      toast({ kind: "err", title: "Couldn’t disconnect X", description: e instanceof Error ? e.message : undefined });
    } finally {
      setBusy(false);
    }
  }
  return (
    <SettingsRow
      icon="x-logo"
      title="X"
      detail={xHandle ? atHandle(xHandle) : "Show it on your profile"}
      end={
        xHandle ? (
          <Button variant="tertiary" size="sm" loading={busy} onPress={disconnect} className="h-6.5 px-2.5">
            Disconnect
          </Button>
        ) : (
          <Button variant="tertiary" size="sm" loading={state.status === "loading"} onPress={connect} className="h-6.5 px-2.5">
            Connect
          </Button>
        )
      }
    />
  );
}
