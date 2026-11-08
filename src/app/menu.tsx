import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { SETTINGS_SECTIONS } from "@/constants/settings";
import { SettingsRow } from "@/features/settings/SettingsRow";
import { SettingsSection } from "@/features/settings/SettingsSection";
import { Tag } from "@/components/ui/Tag";
import { ProfileHead } from "@/features/settings/ProfileHead";
import { getCurrentUser } from "@/services/session";
import { useNotifications } from "@/services/notifications";
import { getMyRank } from "@/services/social";

const SETTINGS = SETTINGS_SECTIONS.filter((s) => s.key !== "help");
const HELP = SETTINGS_SECTIONS.filter((s) => s.key === "help");

// The avatar opens this: the Figma profile header, then (a web change) the pages that aren't tabs, settings, help and sign out.
export default function MenuScreen() {
  const router = useRouter();
  const me = getCurrentUser();
  const unread = useNotifications().unreadCount;
  return (
    <Screen backdrop header={<AppBar left={<BackButton />} />} bottom="none" className="gap-8 px-4">
      <ProfileHead me={me} rank={getMyRank(me.handle)?.rank} />
      <SettingsSection title="Explore">
        <SettingsRow
          icon="bell"
          title="Notifications"
          detail={unread ? `${unread} new` : "You’re all caught up"}
          href="/notifications"
          end={unread ? <Tag tone="accent">{String(unread)}</Tag> : undefined}
        />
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
