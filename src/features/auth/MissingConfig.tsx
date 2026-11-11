import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StatusView } from "@/components/dialogs/StatusView";

// Development aid: shown when .env has no Privy IDs, so the app doesn't hang on the splash screen.
export function MissingConfig() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);
  return (
    <StatusView
      kind="err"
      icon="alert"
      title="Sign-in isn’t set up"
      description="Add EXPO_PUBLIC_PRIVY_APP_ID and EXPO_PUBLIC_PRIVY_CLIENT_ID to .env, then restart the app. The README has the steps."
      actions={null}
    />
  );
}
