import PostHog from "posthog-react-native";
import type { CaptureEvent } from "@posthog/core";
import { APP_ENV, POSTHOG_KEY, POSTHOG_HOST } from "@/constants/env";
import { scrubDeep, scrubText } from "./scrub";

type Props = Record<string, string | number | boolean | null>;

// Every event passes here before sending; "Application Opened" carries the deep link it launched from (a gift link, say).
export const scrubCapture = (event: CaptureEvent | null) =>
  event && { ...event, properties: scrubDeep(event.properties), $set: scrubDeep(event.$set), $set_once: scrubDeep(event.$set_once) };

// Without a key (local runs, tests) every call is a no-op.
export const posthog = POSTHOG_KEY ? new PostHog(POSTHOG_KEY, { host: POSTHOG_HOST, captureAppLifecycleEvents: true, before_send: scrubCapture }) : null;

posthog?.register({ app_env: APP_ENV });

export function track(event: string, props?: Props) {
  posthog?.capture(event, props);
}

// Paths like /claim/CODE carry a gift code, so the name is scrubbed here too.
export function screen(name: string) {
  posthog?.screen(scrubText(name));
}

export function identify(userId: string, props?: Props) {
  posthog?.identify(userId, props);
}

export function resetAnalytics() {
  posthog?.reset();
}
