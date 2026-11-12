import { Linking } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { Tag } from "@/components/ui/Tag";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { enablePush } from "@/services/devices";
import { useAlerts, useSetAlerts } from "@/services/session";
import { SettingsRow } from "./SettingsRow";
import { ToggleList } from "./ToggleList";
import { usePushPermission } from "./usePushPermission";

const DETAIL = { granted: "On for this phone", denied: "Turned off in your phone’s Settings", undetermined: "Orders, gifts and big moves" };

// Push for this phone (ask, or send you to Settings if you said no), price-move alerts saved to your account, then the other kinds.
export function NotificationSettings() {
  const toast = useToast();
  const [permission, setPermission] = usePushPermission();
  const alerts = useAlerts();
  const setAlerts = useSetAlerts();
  const turnOn = () => (permission === "denied" ? Linking.openSettings() : enablePush().then(setPermission).catch(() => toast({ kind: "err", title: "Couldn’t turn on notifications" })));
  return (
    <ToggleList title="Push notifications" description="Choose what we send to your phone." items={NOTIFICATION_PREFS}>
      <SettingsRow
        icon="bell"
        title="This phone"
        detail={permission ? DETAIL[permission] : undefined}
        end={
          permission === "granted" ? (
            <Tag tone="up">On</Tag>
          ) : permission === "denied" ? (
            <Button variant="tertiary" size="sm" icon="sliders" label="Open Settings" onPress={turnOn} />
          ) : permission ? (
            <Button variant="tertiary" size="sm" onPress={turnOn}>
              Turn on
            </Button>
          ) : null
        }
      />
      <SettingsRow
        icon="trend-up"
        title="Price-move alerts"
        detail="When a basket you own moves 3% in a day"
        end={<Switch label="Price-move alerts" checked={alerts} onChange={(on) => setAlerts(on).catch((e: Error) => toast({ kind: "err", title: "Couldn’t save", description: e.message }))} />}
      />
    </ToggleList>
  );
}
