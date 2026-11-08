import { View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { SETTINGS_SECTIONS } from "@/constants/settings";
import { SettingsRow } from "@/features/settings/SettingsRow";
import { SettingsSection } from "@/features/settings/SettingsSection";
import { atHandle } from "@/lib/identity";
import { getCurrentUser } from "@/services/session";

const SETTINGS = SETTINGS_SECTIONS.filter((s) => s.key !== "help");
const HELP = SETTINGS_SECTIONS.filter((s) => s.key === "help");

// The avatar opens this: you, the pages that aren't tabs, every settings section, help and sign out.
export default function MenuScreen() {
  const router = useRouter();
  const me = getCurrentUser();
  return (
    <Screen header={<AppBar left={<BackButton />} title="Menu" />} bottom="none" className="gap-10 px-4">
      <View className="flex-row items-center gap-4">
        <Avatar name={me.name} size="xl" />
        <View className="min-w-0">
          <Text numberOfLines={1} className="text-title font-semibold">
            {me.name}
          </Text>
          <Text className="text-small text-ink-2">{atHandle(me.handle)}</Text>
        </View>
      </View>
      <SettingsSection title="Explore">
        <SettingsRow icon="pie" title="Portfolio" detail="Your baskets and holdings" href="/portfolio" />
        <SettingsRow icon="swap" title="Activity" detail="Buys, sells, gifts and deposits" href="/activity" />
        <SettingsRow icon="gift" title="Gifts" detail="Send baskets and claim yours" href="/gifts" />
      </SettingsSection>
      <SettingsSection title="Settings">
        {SETTINGS.map((s) => (
          <SettingsRow key={s.key} icon={s.icon} title={s.label} detail={s.detail} href={{ pathname: "/settings/[section]", params: { section: s.key } }} />
        ))}
      </SettingsSection>
      <SettingsSection title="Support">
        {HELP.map((s) => (
          <SettingsRow key={s.key} icon={s.icon} title={s.label} detail={s.detail} href={{ pathname: "/settings/[section]", params: { section: s.key } }} />
        ))}
        <SettingsRow icon="log-out" title="Sign out" danger onPress={() => router.dismissAll()} />
      </SettingsSection>
    </Screen>
  );
}
