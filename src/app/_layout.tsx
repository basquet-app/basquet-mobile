import "@/global.css";
import { PrivyProvider, usePrivy } from "@privy-io/expo";
import { QueryClientProvider } from "@tanstack/react-query";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from "@expo-google-fonts/inter";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaListener } from "react-native-safe-area-context";
import { Uniwind } from "uniwind";
import { queryClient } from "@/api/query-client";
import { ToastProvider } from "@/components/toasts/ToastProvider";
import { PRIVY_APP_ID, PRIVY_CLIENT_ID } from "@/constants/env";
import { STACK } from "@/constants/navigation";
import { FONT } from "@/constants/theme";
import { AuthBridge } from "@/features/auth/AuthBridge";

SplashScreen.preventAutoHideAsync();

// One Inter family so fontWeight picks the face, like the web.
const INTER = [
  {
    fontFamily: FONT,
    fontDefinitions: [
      { path: Inter_400Regular, weight: 400 },
      { path: Inter_500Medium, weight: 500 },
      { path: Inter_600SemiBold, weight: 600 },
      { path: Inter_700Bold, weight: 700 },
    ],
  },
];

export default function RootLayout() {
  return (
    <PrivyProvider appId={PRIVY_APP_ID} clientId={PRIVY_CLIENT_ID} config={{ embedded: { ethereum: { createOnLogin: "users-without-wallets" } } }}>
      <QueryClientProvider client={queryClient}>
        <AuthBridge />
        <App />
      </QueryClientProvider>
    </PrivyProvider>
  );
}

// Waits for fonts and Privy's stored session, then shows the app if you're signed in or the sign-in screen if not.
function App() {
  const [loaded] = useFonts(INTER);
  const { isReady, user } = usePrivy();
  const ready = loaded && isReady;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;

  return (
    // Feeds safe-area insets to Uniwind so pt-safe / bottom-safe-or-4 work.
    <GestureHandlerRootView className="flex-1">
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <StatusBar style="light" />
      <ToastProvider>
      <Stack screenOptions={STACK}>
        <Stack.Protected guard={!!user}>
          <Stack.Screen name="(tabs)" />
          {/* Swipe-to-confirm lives on these; iOS's swipe-back would steal the drag, so they use the back button. */}
          {["buy/[id]", "gift", "deposit"].map((name) => (
            <Stack.Screen key={name} name={name} options={{ gestureEnabled: false }} />
          ))}
        </Stack.Protected>
        <Stack.Protected guard={!user}>
          <Stack.Screen name="sign-in" />
        </Stack.Protected>
      </Stack>
      </ToastProvider>
    </SafeAreaListener>
    </GestureHandlerRootView>
  );
}
