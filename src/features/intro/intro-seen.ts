import * as SecureStore from "expo-secure-store";

const KEY = "intro-seen";

// Whether this phone has been through the first-launch intro. Read synchronously so the first screen can be decided before it shows;
// a storage failure counts as seen, so nobody gets stuck on the intro.
export function introSeen() {
  try {
    return SecureStore.getItem(KEY) === "1";
  } catch {
    return true;
  }
}

export function markIntroSeen() {
  try {
    SecureStore.setItem(KEY, "1");
  } catch {
    // Not saved: the intro shows once more next launch, which is harmless.
  }
}
