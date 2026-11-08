import type { ReactNode } from "react";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { findSettingsSection, type SettingsSectionKey } from "@/constants/settings";
import { AccountSettings } from "@/features/settings/AccountSettings";
import { HelpSettings, PaymentsSettings, PreferencesSettings, SecuritySettings } from "@/features/settings/OtherSettings";
import { ToggleList, type ToggleItem } from "@/features/settings/ToggleList";

const PRIVACY: ToggleItem[] = [
  { key: "profile", icon: "users", title: "Public profile", detail: "People can find you by your X handle", on: true },
  { key: "rank", icon: "trophy", title: "Show me on the leaderboard", detail: "Your rank and basket return appear in rankings", on: true },
  { key: "copies", icon: "copy", title: "Let others copy my baskets", detail: "Anyone can start their own basket from yours", on: true },
];

const SECTIONS: Record<SettingsSectionKey, () => ReactNode> = {
  account: () => <AccountSettings />,
  notifications: () => <ToggleList title="Push notifications" description="Choose what we send to your phone." items={NOTIFICATION_PREFS} />,
  preferences: () => <PreferencesSettings />,
  privacy: () => <ToggleList title="Privacy" description="Control what other people can see." items={PRIVACY} />,
  payments: () => <PaymentsSettings />,
  security: () => <SecuritySettings />,
  help: () => <HelpSettings />,
};

// One settings section on its own screen, named in the top bar (the web phone settings screens).
export default function SettingsSectionScreen() {
  const { section } = useLocalSearchParams<{ section: string }>();
  const meta = findSettingsSection(section);
  if (!meta) return null;
  return (
    <Screen header={<AppBar left={<BackButton />} title={meta.label} />} bottom="none" className="px-4">
      {SECTIONS[meta.key]()}
    </Screen>
  );
}
