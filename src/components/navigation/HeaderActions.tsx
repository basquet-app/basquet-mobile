import { Stack, useRouter } from "expo-router";
import { NOTIFICATIONS } from "@/data/notifications";

const UNREAD = NOTIFICATIONS.filter((n) => n.unread).length;

// Bell and profile in the tab headers; the profile opens the Menu with everything that isn't a tab.
export function HeaderActions() {
  const router = useRouter();
  return (
    <Stack.Toolbar placement="right">
      <Stack.Toolbar.Button icon="bell" accessibilityLabel="Notifications" onPress={() => router.push("/notifications")}>
        {UNREAD ? <Stack.Toolbar.Badge>{String(UNREAD)}</Stack.Toolbar.Badge> : null}
      </Stack.Toolbar.Button>
      <Stack.Toolbar.Button icon="person.crop.circle" accessibilityLabel="Menu" onPress={() => router.push("/menu")} />
    </Stack.Toolbar>
  );
}
