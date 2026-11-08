import type { NativeStackNavigationOptions } from "expo-router";
import { COLORS } from "./theme";

// Screens draw the web AppBar themselves; the native stack only handles push, swipe-back and sheets.
export const STACK: NativeStackNavigationOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: COLORS.canvas },
};

// Bottom sheet for flows like Buy and Gift, in the web modal's surface colour.
export const SHEET: NativeStackNavigationOptions = {
  presentation: "formSheet",
  sheetGrabberVisible: true,
  sheetCornerRadius: 28,
  sheetAllowedDetents: [0.92],
  contentStyle: { backgroundColor: COLORS.surface },
};
