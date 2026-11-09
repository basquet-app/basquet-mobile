import type { NativeStackNavigationOptions } from "expo-router";
import { COLORS } from "./theme";

// Screens draw the web AppBar themselves; the native stack only handles push and swipe-back.
export const STACK: NativeStackNavigationOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: COLORS.canvas },
};
