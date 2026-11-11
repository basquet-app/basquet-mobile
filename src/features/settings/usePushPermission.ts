import { useEffect, useState } from "react";
import { AppState } from "react-native";
import { pushPermission, type PushPermission } from "@/lib/push";

// The phone's push permission, re-read when you come back from the Settings app.
export function usePushPermission() {
  const [permission, setPermission] = useState<PushPermission | undefined>();
  useEffect(() => {
    const read = () => pushPermission().then(setPermission).catch(() => undefined);
    read();
    const subscription = AppState.addEventListener("change", (state) => state === "active" && read());
    return () => subscription.remove();
  }, []);
  return [permission, setPermission] as const;
}
