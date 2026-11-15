import type { ReactNode } from "react";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { findSettingsSection, type SettingsSectionKey } from "@/constants/settings";
import { AccountSettings } from "@/features/settings/AccountSettings";
import { NotificationSettings } from "@/features/settings/NotificationSettings";
import { HelpSettings, PaymentsSettings, PreferencesSettings, SecuritySettings } from "@/features/settings/OtherSettings";

const SECTIONS: Record<SettingsSectionKey, () => ReactNode> = {
  account: () => <AccountSettings />,
  notifications: () => <NotificationSettings />,
  preferences: () => <PreferencesSettings />,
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
