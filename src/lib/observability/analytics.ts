import PostHog from "posthog-react-native";
import { APP_ENV, POSTHOG_KEY, POSTHOG_HOST } from "@/constants/env";

type Props = Record<string, string | number | boolean | null>;

// Without a key (local runs, tests) every call is a no-op.
export const posthog = POSTHOG_KEY ? new PostHog(POSTHOG_KEY, { host: POSTHOG_HOST, captureAppLifecycleEvents: true }) : null;

posthog?.register({ app_env: APP_ENV });

export function track(event: string, props?: Props) {
  posthog?.capture(event, props);
}

export function screen(name: string) {
  posthog?.screen(name);
}

export function identify(userId: string, props?: Props) {
  posthog?.identify(userId, props);
}

export function resetAnalytics() {
  posthog?.reset();
}
