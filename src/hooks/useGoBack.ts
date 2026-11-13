import { useRouter } from "expo-router";

// Back, or Home when there is nowhere to go back to: a screen opened straight from a link or a notification has no screen
// behind it, and a plain back would leave the person stuck there.
export function useGoBack() {
  const router = useRouter();
  return () => (router.canGoBack() ? router.back() : router.replace("/"));
}
