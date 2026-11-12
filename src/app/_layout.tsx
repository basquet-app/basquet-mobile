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
import { MissingConfig } from "@/features/auth/MissingConfig";
import { Offline } from "@/features/auth/Offline";
import { useBootData } from "@/features/auth/useBootData";
import { Unavailable } from "@/features/geo/Unavailable";
import { PushBridge } from "@/features/push/PushBridge";
import { useLocation } from "@/services/geo";
import { ScreenTracker } from "@/lib/observability/ScreenTracker";
import { initSentry, Sentry } from "@/lib/observability/sentry";

initSentry();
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

function RootLayout() {
  // Without a Privy App ID the SDK never becomes ready; say how to fix it instead of an endless splash.
  if (!PRIVY_APP_ID) return <MissingConfig />;
  return (
    <PrivyProvider appId={PRIVY_APP_ID} clientId={PRIVY_CLIENT_ID} config={{ embedded: { ethereum: { createOnLogin: "users-without-wallets" } } }}>
      <QueryClientProvider client={queryClient}>
        <AuthBridge />
        <App />
      </QueryClientProvider>
    </PrivyProvider>
  );
}

// Waits for fonts, Privy's stored session and (once signed in) the core data; then sign-in, welcome or the app.
function App() {
  const [loaded] = useFonts(INTER);
  const { isReady, user } = usePrivy();
  const boot = useBootData(!!user);
  // A failed location check (offline) doesn't hold the app up; the backend still checks every signed-in request.
  const geo = useLocation();
  const ready = loaded && isReady && boot.ready && !geo.isPending;
  const signedIn = !!user;
  // New accounts have no handle yet; they pick one before the app opens.
  const named = !!boot.me?.handle;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;
  if (geo.data && !geo.data.allowed) return <Unavailable location={geo.data} onRetry={() => geo.refetch()} />;
  // Signed in but your account didn't load (no network, or the backend is down): say so instead of showing an empty app.
  if (signedIn && boot.failed) return <Offline onRetry={boot.retry} />;

  return (
    // Feeds safe-area insets to Uniwind so pt-safe / bottom-safe-or-4 work.
    <GestureHandlerRootView className="flex-1">
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <StatusBar style="light" />
      <ScreenTracker />
      <ToastProvider>
      {signedIn && named ? <PushBridge /> : null}
      <Stack screenOptions={STACK}>
        {/* Signed out you can browse everything; action screens send guests to sign-in (guestGated). */}
        <Stack.Protected guard={!signedIn || named}>
          <Stack.Screen name="(tabs)" />
          {/* Swipe-to-confirm lives on these; iOS's swipe-back would steal the drag, so they use the back button. */}
          {["buy/[id]", "gift", "deposit"].map((name) => (
            <Stack.Screen key={name} name={name} options={{ gestureEnabled: false }} />
          ))}
        </Stack.Protected>
        <Stack.Protected guard={signedIn && !named}>
          <Stack.Screen name="welcome" />
        </Stack.Protected>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="sign-in" />
        </Stack.Protected>
      </Stack>
      </ToastProvider>
    </SafeAreaListener>
    </GestureHandlerRootView>
  );
}

// Catches render crashes and reports them with the screen they happened on.
export default Sentry.wrap(RootLayout);
