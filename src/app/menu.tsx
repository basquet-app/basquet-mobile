import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { SETTINGS_SECTIONS } from "@/constants/settings";
import { useIsGuest } from "@/features/auth/guest";
import { useSignOut } from "@/features/auth/useSignOut";
import { SettingsRow } from "@/features/settings/SettingsRow";
import { SettingsSection } from "@/features/settings/SettingsSection";
import { ProfileHead } from "@/features/settings/ProfileHead";
import { useCurrentUser } from "@/services/session";

const SETTINGS = SETTINGS_SECTIONS.filter((s) => s.key !== "help");
const HELP = SETTINGS_SECTIONS.filter((s) => s.key === "help");

// The avatar opens this: the Figma profile header, then (a web change) the pages that aren't tabs, settings, help and sign out.
export default function MenuScreen() {
  const router = useRouter();
  const signOut = useSignOut();
  const me = useCurrentUser();
  const guest = useIsGuest();
  return (
    <Screen backdrop header={<AppBar left={<BackButton />} />} bottom="none" className="gap-8 px-4">
      <ProfileHead me={me} />
      <SettingsSection title="Explore">
        <SettingsRow icon="swap" title="Activity" detail="Buys, sells, gifts and transfers" href="/activity" />
        <SettingsRow icon="arrow-up" title="Withdraw" detail="Send USDC to a wallet or exchange" href="/withdraw" />
        <SettingsRow icon="gift" title="Gifts" detail="Send baskets and claim yours" href="/gifts" />
        <SettingsRow icon="sparkle" title="Learn" detail="How baskets, buying and gifting work" href="/learn" />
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
        {guest ? (
          <SettingsRow icon="log-out" title="Sign in" detail="Buy, gift and follow" onPress={() => router.push("/sign-in")} />
        ) : (
          <SettingsRow
            icon="log-out"
            title="Sign out"
            danger
            onPress={() => {
              router.dismissAll();
              signOut();
            }}
          />
        )}
      </SettingsSection>
    </Screen>
  );
}
