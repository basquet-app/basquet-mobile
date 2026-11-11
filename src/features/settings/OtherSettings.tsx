import { useState } from "react";
import { Linking } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { Tag } from "@/components/ui/Tag";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { formatUsd } from "@/lib/format";
import { useCash } from "@/services/session";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

const THEMES = [
  { value: "System", label: "System", icon: "monitor" as const },
  { value: "Dark", label: "Dark", icon: "moon" as const },
  { value: "Light", label: "Light", icon: "sun" as const },
];

export function PreferencesSettings() {
  const [theme, setTheme] = useState("Dark");
  const [hidden, setHidden] = useState(false);
  return (
    <SettingsSection title="Preferences" hideHead>
      <SettingsRow icon="sliders" title="Appearance" end={<SegmentedControl block iconOnly options={THEMES} value={theme} onChange={setTheme} />} />
      <SettingsRow icon="lock" title="Hide balances" detail="Show asterisks until you tap the eye" end={<Switch label="Hide balances" checked={hidden} onChange={setHidden} />} />
    </SettingsSection>
  );
}

export function PaymentsSettings() {
  const cash = useCash();
  return (
    <SettingsSection title="Payments" hideHead>
      <SettingsRow icon="wallet" title="Basquet balance" detail={`${formatUsd(cash)} available`} end={<Tag tone="accent">Default</Tag>} />
      <SettingsRow icon="card" title="Apple Pay" detail="Top up as you buy" end={<Tag tone="up">Connected</Tag>} />
    </SettingsSection>
  );
}

export function SecuritySettings() {
  const toast = useToast();
  return (
    <SettingsSection title="Security" hideHead>
      <SettingsRow
        icon="shield"
        title="This device"
        detail="Signed in with an email code"
        end={
          <Button variant="tertiary" size="sm" onPress={() => toast({ kind: "ok", title: "Signed out on all other devices" })}>
            Sign out others
          </Button>
        }
      />
      <SettingsRow
        icon="alert"
        danger
        title="Delete account"
        detail="Sell everything, withdraw, then remove your profile"
        end={
          <Button variant="ghostDanger" size="sm" onPress={() => toast({ kind: "ok", title: "We emailed you a link to confirm" })}>
            Delete
          </Button>
        }
      />
    </SettingsSection>
  );
}

export function HelpSettings() {
  return (
    <SettingsSection title="Help" hideHead>
      <SettingsRow icon="mail" title="Contact support" detail={SUPPORT_EMAIL} onPress={() => Linking.openURL(`mailto:${SUPPORT_EMAIL}`)} />
      <SettingsRow icon="zap" title="App version" detail="1.0.0 · Base mainnet" />
    </SettingsSection>
  );
}
