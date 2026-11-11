import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { AndroidImportance } from "expo-notifications";
import { Platform } from "react-native";

export type PushPermission = "granted" | "denied" | "undetermined";

// A push that arrives while the app is open still shows as a banner.
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

export async function pushPermission(): Promise<PushPermission> {
  return (await Notifications.getPermissionsAsync()).status as PushPermission;
}

// Android 13+ only shows the permission prompt once a channel exists.
export async function askPushPermission(): Promise<PushPermission> {
  if (Platform.OS === "android") await Notifications.setNotificationChannelAsync("default", { name: "Basquet", importance: AndroidImportance.DEFAULT });
  return (await Notifications.requestPermissionsAsync()).status as PushPermission;
}

// Expo push tokens are tied to an EAS project; without one there's nothing the backend could send to.
export async function expoPushToken(): Promise<string | null> {
  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) {
    console.info("Push: no EAS projectId in the app config yet (run `eas init`), so this device isn't registered for push.");
    return null;
  }
  try {
    return (await Notifications.getExpoPushTokenAsync({ projectId })).data;
  } catch (error) {
    console.info("Push: couldn't get an Expo push token", error);
    return null;
  }
}

// Where a tapped push wants to go: the backend sends the notification's in-app href.
export function pushHref(response: Notifications.NotificationResponse | null): string | null {
  const data = response?.notification.request.content.data;
  const href = data?.href ?? data?.url;
  return typeof href === "string" && href.startsWith("/") ? href : null;
}
