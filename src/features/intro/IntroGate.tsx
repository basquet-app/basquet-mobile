import { usePathname, useRouter } from "expo-router";
import { useEffect } from "react";
import { introSeen } from "./intro-seen";

// A signed-out first launch opens on the intro. Only from Home: someone arriving by a link (a gift, a basket) goes where the link points.
export function IntroGate({ active }: { active: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (active && pathname === "/" && !introSeen()) router.replace("/intro");
  }, [active, pathname, router]);
  return null;
}
