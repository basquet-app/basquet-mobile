import { Platform } from "react-native";
import { api } from "@/api/client";
import { askPushPermission, expoPushToken, pushPermission } from "@/lib/push";

// The token this phone registered, so signing out can remove exactly it.
let registered: string | null = null;

async function register() {
  const token = await expoPushToken();
  if (!token) return;
  await api("/me/devices", { method: "POST", body: { token, platform: Platform.OS === "android" ? "android" : "ios" } });
  registered = token;
}

// Registers silently when push is already allowed; never prompts.
export async function registerIfAllowed() {
  if ((await pushPermission()) === "granted") await register();
}

// Prompts (only if never asked), then registers when allowed. Resolves to the permission.
export async function enablePush() {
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

