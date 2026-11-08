import type { NativeStackNavigationOptions } from "expo-router";
import { COLORS, FONT } from "./theme";

// Shared native header look: transparent over the canvas, Inter titles, icon-only back button.
export const HEADER: NativeStackNavigationOptions = {
  headerTransparent: true,
  headerTintColor: COLORS.ink,
  headerTitleStyle: { fontFamily: FONT, fontWeight: "600", color: COLORS.ink },
  headerLargeTitleStyle: { fontFamily: FONT, fontWeight: "700", color: COLORS.ink },
  headerShadowVisible: false,
  headerLargeTitleShadowVisible: false,
  headerBackButtonDisplayMode: "minimal",
  contentStyle: { backgroundColor: COLORS.canvas },
};

export const LARGE_HEADER: NativeStackNavigationOptions = { ...HEADER, headerLargeTitleEnabled: true };

// Bottom sheet for flows like Buy and Gift.
export const SHEET: NativeStackNavigationOptions = {
  presentation: "formSheet",
  headerShown: false,
  sheetGrabberVisible: true,
  sheetCornerRadius: 32,
  sheetAllowedDetents: [0.92],
  contentStyle: { backgroundColor: COLORS.surface },
};
