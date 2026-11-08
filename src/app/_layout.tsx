import "@/global.css";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from "@expo-google-fonts/inter";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { HEADER, LARGE_HEADER, SHEET } from "@/constants/navigation";
import { FONT } from "@/constants/theme";

SplashScreen.preventAutoHideAsync();

// One Inter family so fontWeight picks the face, like on the web.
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
    <>
      <StatusBar style="light" />
      <Stack screenOptions={HEADER}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="basket/[id]" options={{ title: "" }} />
        <Stack.Screen name="menu" options={{ ...LARGE_HEADER, title: "Menu" }} />
        <Stack.Screen name="portfolio" options={{ ...LARGE_HEADER, title: "Portfolio" }} />
        <Stack.Screen name="activity" options={{ ...LARGE_HEADER, title: "Activity" }} />
        <Stack.Screen name="gifts" options={{ ...LARGE_HEADER, title: "Gifts" }} />
        <Stack.Screen name="notifications" options={{ ...LARGE_HEADER, title: "Notifications" }} />
        <Stack.Screen name="settings/[section]" options={LARGE_HEADER} />
        <Stack.Screen name="buy/[id]" options={SHEET} />
        <Stack.Screen name="gift" options={SHEET} />
        <Stack.Screen name="deposit" options={{ ...SHEET, sheetAllowedDetents: [0.6] }} />
        <Stack.Screen name="build" options={SHEET} />
      </Stack>
    </>
  );
}
