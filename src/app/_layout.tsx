import "@/global.css";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from "@expo-google-fonts/inter";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaListener } from "react-native-safe-area-context";
import { Uniwind } from "uniwind";
import { ToastProvider } from "@/components/toasts/ToastProvider";
import { SHEET, STACK } from "@/constants/navigation";
import { FONT } from "@/constants/theme";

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
  const [loaded] = useFonts(INTER);
  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);
  if (!loaded) return null;

  return (
    // Feeds safe-area insets to Uniwind so pt-safe / bottom-safe-or-4 work.
    <GestureHandlerRootView className="flex-1">
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <StatusBar style="light" />
      <ToastProvider>
      <Stack screenOptions={STACK}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="search" options={SHEET} />
        {/* Swipe-to-confirm lives on these; iOS's swipe-back would steal the drag, so they use the back button. */}
        {["buy/[id]", "gift", "deposit"].map((name) => (
          <Stack.Screen key={name} name={name} options={{ gestureEnabled: false }} />
        ))}
      </Stack>
      </ToastProvider>
    </SafeAreaListener>
    </GestureHandlerRootView>
  );
}
