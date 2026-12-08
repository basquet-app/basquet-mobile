import * as Notifications from "expo-notifications";
import { router, type Href } from "expo-router";
import { AppState } from "react-native";
import { useEffect } from "react";
import { pushHref } from "@/lib/push";
import { registerIfAllowed } from "@/services/devices";

// Mounted once you're in the app: re-registers this phone if push is allowed, and a tapped push opens what it's about.
export function PushBridge() {
  useEffect(() => {
    const renew = () => registerIfAllowed().catch((error) => console.info("Push: couldn't register this device", error));
    void renew();
    const foreground = AppState.addEventListener("change", state => { if (state === "active") void renew(); });
    const open = (response: Notifications.NotificationResponse | null) => {
      const href = pushHref(response);
      if (!href) return;
      router.push(href as Href);
      Notifications.clearLastNotificationResponse();
    };
    open(Notifications.getLastNotificationResponse());
    const subscription = Notifications.addNotificationResponseReceivedListener(open);
    return () => { foreground.remove(); subscription.remove(); };
  }, []);
  return null;
}
