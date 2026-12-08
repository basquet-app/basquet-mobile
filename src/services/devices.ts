import { Platform } from "react-native";
import { api } from "@/api/client";
import { askPushPermission, expoPushToken, pushPermission } from "@/lib/push";

// Serialize registration and revocation so a slow foreground refresh cannot undo sign-out.
let pending: Promise<unknown> = Promise.resolve();
let generation = 0;
function queue<T>(action: () => Promise<T>): Promise<T> {
  const result = pending.then(action);
  pending = result.catch(() => undefined);
  return result;
}

async function register(start: number) {
  const token = await expoPushToken();
  if (!token || start !== generation) return;
  await api("/me/devices", { method: "POST", body: { token, platform: Platform.OS === "android" ? "android" : "ios" } });
}

// Registers silently when push is already allowed; never prompts.
export async function registerIfAllowed() {
  const start = generation;
  if ((await pushPermission()) === "granted") await queue(() => register(start));
}

// Prompts (only if never asked), then registers when allowed. Resolves to the permission.
export async function enablePush() {
  const start = generation;
  const current = await pushPermission();
  const permission = current === "undetermined" ? await askPushPermission() : current;
  if (permission === "granted") await queue(() => register(start));
  return permission;
}

// After account deletion the backend has already removed this phone; just drop the local token.
export function forgetPush() {
  generation++;
}

export async function unregisterPush() {
  generation++;
  await queue(() => api("/me/devices", { method: "DELETE", body: {} }));
}
