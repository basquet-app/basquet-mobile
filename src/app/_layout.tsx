import "@/global.css";
import { GUEST_MODE_ONLY, PrivyElements, PrivyProvider, usePrivy } from "@/lib/privy";
import { QueryClientProvider } from "@tanstack/react-query";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from "@expo-google-fonts/inter";
import { useFonts } from "expo-font";
import { Stack, usePathname } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { COLORS } from "@/constants/theme";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaListener } from "react-native-safe-area-context";
import { Uniwind } from "uniwind";
import { queryClient } from "@/api/query-client";
import { ToastProvider } from "@/components/toasts/ToastProvider";
import { DialogProvider } from "@/components/dialogs/DialogProvider";
import { PRIVY_APP_ID, PRIVY_CLIENT_ID } from "@/constants/env";
import { STACK } from "@/constants/navigation";
import { FONT } from "@/constants/theme";
import { AuthBridge } from "@/features/auth/AuthBridge";
import { MissingConfig } from "@/features/auth/MissingConfig";
import { Offline } from "@/features/auth/Offline";
import { useBootData } from "@/features/auth/useBootData";
import { Unavailable } from "@/features/geo/Unavailable";
import { PushBridge } from "@/features/push/PushBridge";
import { PriceStreamBridge } from "@/features/prices/PriceStreamBridge";
import { PendingGiftBridge } from "@/features/gifts/PendingGiftBridge";
import { useLocation } from "@/services/geo";
import { OnboardingGate } from "@/features/auth/OnboardingGate";
import { IntroGate } from "@/features/intro/IntroGate";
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
  // No Privy keys in a development build: browse as a guest. In production, say how to fix it instead of an endless splash.
  if (GUEST_MODE_ONLY) {
    return (
      <QueryClientProvider client={queryClient}>
        <AuthBridge />
        <App />
      </QueryClientProvider>
    );
  }
  if (!PRIVY_APP_ID) return <MissingConfig />;
  return (
    <PrivyProvider appId={PRIVY_APP_ID} clientId={PRIVY_CLIENT_ID} config={{ embedded: { ethereum: { createOnLogin: "off" } } }}>
      <QueryClientProvider client={queryClient}>
        <AuthBridge />
        <App />
      </QueryClientProvider>
      {/* Where Privy draws its own sheets, such as card and Apple Pay funding on Deposit. */}
      <PrivyElements config={{ appearance: { colorScheme: "dark" } }} />
    </PrivyProvider>
  );
}

// Holds the splash for fonts, Privy's stored session and the core data; then the app (guests too), welcome or sign-in.
function App() {
  // If the fonts fail to load the app opens in the system font instead of sitting on the splash.
  const [fontsLoaded, fontError] = useFonts(INTER);
  const loaded = fontsLoaded || !!fontError;
  const { isReady, user } = usePrivy();
  const boot = useBootData(!!user);
  // A failed location check (offline) doesn't hold the app up; the backend still checks every signed-in request.
  const geo = useLocation();
  const ready = loaded && isReady && boot.ready && !geo.isPending;
  const signedIn = !!user;
  // New accounts have no handle yet; they pick one before the app opens. Until your account has loaded, assume you have one,
  // so the stack starts on the tabs (it mounts before the data arrives) instead of falling through to another screen.
  const named = boot.me ? !!boot.me.handle : true;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  // The router needs its navigator from the first render, so the stack always mounts; the splash covers it until ready.
  const blocked = ready && geo.data && !geo.data.allowed ? geo.data : null;
  // Signed in but your account didn't load (no network, or the backend is down): say so instead of showing an empty app.
  const offline = ready && signedIn && boot.failed;
  // Just signed in and the account is still loading: cover the screen, so a new account goes straight to Welcome instead of
  // flashing Home first (the stack assumes a username until the account arrives). The cover stays until the move to Welcome
  // has happened, since that runs a render after the account arrives.
  const pathname = usePathname();
  const loadingAccount = (signedIn && !boot.me && !boot.failed) || (signedIn && !named && pathname !== "/welcome");

  return (
    // Feeds safe-area insets to Uniwind so pt-safe / bottom-safe-or-4 work.
    <GestureHandlerRootView className="flex-1">
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <StatusBar style="light" />
      <ScreenTracker />
      <OnboardingGate needsName={ready && signedIn && !named} />
      <IntroGate active={ready && !signedIn} />
      <ToastProvider>
      <DialogProvider>
      <PriceStreamBridge />
      {signedIn && named ? <PushBridge /> : null}
      {signedIn ? <PendingGiftBridge named={named} /> : null}
      <Stack screenOptions={STACK}>
        {/* Signed out you can browse everything; action screens send guests to sign-in (guestGated). */}
        <Stack.Protected guard={!signedIn || named}>
          <Stack.Screen name="(tabs)" />
          {/* Swipe-to-confirm lives on these; iOS's swipe-back would steal the drag, so they use the back button. */}
          {["buy/[id]", "gift", "deposit", "rebalance/[id]", "build", "withdraw"].map((name) => (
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
      {blocked || offline ? (
        <View className="absolute inset-0 bg-canvas">
          {blocked ? <Unavailable location={blocked} onRetry={() => geo.refetch()} /> : <Offline onRetry={boot.retry} />}
        </View>
      ) : loadingAccount ? (
        <View className="absolute inset-0 items-center justify-center bg-canvas">
          <ActivityIndicator color={COLORS.lime} />
        </View>
      ) : null}
      </DialogProvider>
      </ToastProvider>
    </SafeAreaListener>
    </GestureHandlerRootView>
  );
}

// Catches render crashes and reports them with the screen they happened on.
export default Sentry.wrap(RootLayout);
