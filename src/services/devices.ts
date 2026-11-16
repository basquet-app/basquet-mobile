import { Platform } from "react-native";
import { api } from "@/api/client";
import { askPushPermission, expoPushToken, pushPermission } from "@/lib/push";
import { pushSwitchedOff, setPushSwitchedOff } from "@/lib/push-off";

// The token this phone registered, so signing out can remove exactly it.
let registered: string | null = null;

async function register() {
  const token = await expoPushToken();
  if (!token) return;
  await api("/me/devices", { method: "POST", body: { token, platform: Platform.OS === "android" ? "android" : "ios" } });
  registered = token;
}

// Registers silently when push is already allowed and not switched off in Settings; never prompts.
export async function registerIfAllowed() {
  if (!pushSwitchedOff() && (await pushPermission()) === "granted") await register();
}

// Prompts (only if never asked), then registers when allowed. Resolves to the permission.
export async function enablePush() {
  setPushSwitchedOff(false);
  const current = await pushPermission();
  const permission = current === "undetermined" ? await askPushPermission() : current;
  if (permission === "granted") await register();
  return permission;
}

// After account deletion the backend has already removed this phone; just drop the local token.
export function forgetPush() {
  registered = null;
}

export async function unregisterPush() {
  if (!registered) return;
  await api("/me/devices", { method: "DELETE", body: { token: registered } });
  registered = null;
}

// The Settings switch: this phone stops getting pushes (the backend forgets its token) until it is switched back on.
// Notices still show in the Notifications tab.
export async function disablePush() {
  setPushSwitchedOff(true);
  const token = registered ?? (await expoPushToken());
  if (token) await api("/me/devices", { method: "DELETE", body: { token } });
  registered = null;
}
