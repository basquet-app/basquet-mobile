import * as SecureStore from "expo-secure-store";

const KEY = "push-off";

// Whether push was switched off in Settings on this phone. Kept on the phone, since it is about this phone only;
// a storage failure counts as on, which is what the phone's own permission already allows.
export function pushSwitchedOff() {
  try {
    return SecureStore.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function setPushSwitchedOff(off: boolean) {
  try {
    if (off) SecureStore.setItem(KEY, "1");
    else SecureStore.deleteItemAsync(KEY).catch(() => undefined);
  } catch {
    // Not saved: the switch shows its old position next launch.
  }
}
