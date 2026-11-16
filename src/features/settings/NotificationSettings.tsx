import { Linking } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { enablePush } from "@/services/devices";
import { useAlerts, useNotificationPrefs, useSetAlerts, useSetNotificationPref } from "@/services/session";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";
import { usePushPermission } from "./usePushPermission";

const DETAIL = { granted: "On for this phone", denied: "Off. Turn it on in your phone’s Settings.", undetermined: "Hear about your orders, gifts and big moves" };
const OFF = "Off. Notices still show in the app.";

// Push for this phone (ask, or send you to Settings if you said no), then each kind of notice. The main switch and each kind
// are saved to your account (push_prefs), so they hold on every phone and the backend respects them.
export function NotificationSettings() {
  const toast = useToast();
  const [permission, setPermission] = usePushPermission();
  const alerts = useAlerts();
  const setAlerts = useSetAlerts();
  const prefs = useNotificationPrefs();
  const setPref = useSetNotificationPref();
  const failed = (e: Error) => toast({ kind: "err", title: "Couldn’t save", description: e.message });
  const off = prefs.all === false;
  const turnOn = () =>
    permission === "denied"
      ? Linking.openSettings()
      : enablePush()
          .then((p) => (setPermission(p), setPref(["all", true])))
          .catch(() => toast({ kind: "err", title: "Couldn’t turn on notifications" }));
  const turnOff = () => setPref(["all", false]).catch(failed);
  return (
    <SettingsSection title="Push notifications" description="Choose what we send to your phone." hideHead>
      <SettingsRow
        icon="bell"
        title="This phone"
        detail={permission === "granted" && off ? OFF : permission ? DETAIL[permission] : undefined}
        end={
          permission === "granted" ? (
            <Switch label="Push notifications" checked={!off} onChange={(on) => (on ? turnOn() : turnOff())} />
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
        title="Price moves"
        detail="A basket you own moves 3% or more in a day"
        end={<Switch label="Price moves" checked={alerts} onChange={(on) => setAlerts(on).catch(failed)} />}
      />
      {/* Saved to your account: a kind that is off still shows in Notifications, it just doesn’t reach your phone. */}
      {NOTIFICATION_PREFS.map((p) => (
        <SettingsRow key={p.key} icon={p.icon} title={p.title} detail={p.detail} end={<Switch label={p.title} checked={prefs[p.key] !== false} onChange={(on) => setPref([p.key, on]).catch(failed)} />} />
      ))}
    </SettingsSection>
  );
}
