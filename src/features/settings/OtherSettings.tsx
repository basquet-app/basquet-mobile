import * as Application from "expo-application";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { Tag } from "@/components/ui/Tag";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { PRIVACY_URL, TERMS_URL } from "@/constants/legal";
import { formatUsd } from "@/lib/format";
import { useCash } from "@/services/session";
import { useContactSupport } from "@/hooks/useContactSupport";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function PaymentsSettings() {
  const cash = useCash();
  const router = useRouter();
  return (
    <SettingsSection title="Payments" hideHead>
      <SettingsRow icon="wallet" title="Basquet balance" detail={`${formatUsd(cash)} available`} end={<Tag tone="accent">Default</Tag>} />
      <SettingsRow icon="deposit" title="Deposit" detail="Send USDC on Base from any wallet or exchange" onPress={() => router.push("/deposit")} />
    </SettingsSection>
  );
}

export function SecuritySettings() {
  const router = useRouter();
  return (
    <SettingsSection title="Security" hideHead>
      <SettingsRow icon="shield" title="This device" detail="Signed in with an email code" />
      <SettingsRow icon="alert" danger title="Delete account" detail="Remove your profile, posts and follows" onPress={() => router.push("/delete-account")} />
    </SettingsSection>
  );
}

const VERSION = `${Application.nativeApplicationVersion ?? "1.0.0"} (${Application.nativeBuildVersion ?? "dev"})`;

export function HelpSettings() {
  const contactSupport = useContactSupport();
  return (
    <SettingsSection title="Help" hideHead>
      <SettingsRow icon="mail" title="Contact support" detail={SUPPORT_EMAIL} onPress={contactSupport} />
      <SettingsRow icon="shield" title="Privacy policy" onPress={() => WebBrowser.openBrowserAsync(PRIVACY_URL)} />
      <SettingsRow icon="help" title="Terms" onPress={() => WebBrowser.openBrowserAsync(TERMS_URL)} />
      <SettingsRow icon="zap" title="App version" detail={`${VERSION} · Base mainnet`} />
    </SettingsSection>
  );
}
