import { usePathname } from "expo-router";
import { useEffect } from "react";
import { screen } from "./analytics";

// Expo Router has no navigation container to hook, so screens are tracked from the path.
export function ScreenTracker() {
  const pathname = usePathname();
  useEffect(() => {
    screen(pathname);
  }, [pathname]);
  return null;
}
