import { usePathname, useRouter } from "expo-router";
import { useEffect } from "react";

// A signed-in account with no handle yet belongs on Welcome, wherever it lands (a cold start, a link, the first unguarded screen
// the router falls back to). The stack's guards hide the tabs; this makes sure the fallback is Welcome and nothing else.
export function OnboardingGate({ needsName }: { needsName: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (needsName && pathname !== "/welcome") router.replace("/welcome");
  }, [needsName, pathname, router]);
  return null;
}
