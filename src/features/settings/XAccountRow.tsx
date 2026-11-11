import { useLinkWithOAuth, usePrivy } from "@privy-io/expo";
import { errorCode, errorStatus } from "@/api/optional";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { atHandle } from "@/lib/identity";
import { useSyncX, useXHandle } from "@/services/x";
import { SettingsRow } from "./SettingsRow";

const reason = (e: unknown) =>
  errorStatus(e) === 404 ? "Connecting X isn’t available yet." : errorCode(e) === "x_not_linked" ? "X didn’t finish linking. Try again." : e instanceof Error ? e.message : undefined;

// Connect X through Privy's sign-in with X, then have the backend sync the handle; shows the handle once connected.
export function XAccountRow() {
  const toast = useToast();
  const { user } = usePrivy();
  const { link, state } = useLinkWithOAuth();
  const xHandle = useXHandle();
  const sync = useSyncX();
  // Already linked in Privy (say, from another device) means only the sync is missing.
  const linked = user?.linked_accounts.some((a) => a.type === "twitter_oauth");
  async function connect() {
    try {
      if (!linked) await link({ provider: "twitter" });
      const handle = await sync();
      toast({ kind: "ok", title: handle ? `Connected ${atHandle(handle)}` : "X connected" });
    } catch (e) {
      toast({ kind: "err", title: "Couldn’t connect X", description: reason(e) });
    }
  }
  return (
    <SettingsRow
      icon="x-logo"
      title="X"
      detail={xHandle ? atHandle(xHandle) : "Show your X handle on your profile"}
      end={
        xHandle ? (
          <Tag tone="up">Connected</Tag>
        ) : (
          <Button variant="tertiary" size="sm" loading={state.status === "loading"} onPress={connect} className="h-6.5 px-2.5">
            Connect
          </Button>
        )
      }
    />
  );
}
