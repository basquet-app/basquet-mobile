import "@/global.css";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from "@expo-google-fonts/inter";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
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
    <SafeAreaListener onChange={({ insets }) => Uniwind.updateInsets(insets)}>
      <StatusBar style="light" />
      <ToastProvider>
      <Stack screenOptions={STACK}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="search" options={SHEET} />
        <Stack.Screen name="buy/[id]" options={SHEET} />
        <Stack.Screen name="gift" options={SHEET} />
        <Stack.Screen name="deposit" options={{ ...SHEET, sheetAllowedDetents: [0.62] }} />
        <Stack.Screen name="build" options={SHEET} />
      </Stack>
      </ToastProvider>
    </SafeAreaListener>
  );
}
