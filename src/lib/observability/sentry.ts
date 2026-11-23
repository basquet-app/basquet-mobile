import * as Sentry from "@sentry/react-native";
import type { Breadcrumb, ErrorEvent, Event } from "@sentry/react-native";
import { APP_ENV, SENTRY_DSN } from "@/constants/env";
import { scrubDeep } from "./scrub";

// Gift codes, emails and addresses out of every URL, message, breadcrumb and span before anything is sent.
export const SCRUB_HOOKS = {
  beforeSend: (event: ErrorEvent) => scrubDeep(event),
  beforeSendTransaction: <T extends Event>(event: T) => scrubDeep(event),
  beforeBreadcrumb: (breadcrumb: Breadcrumb) => scrubDeep(breadcrumb),
};

// Without a DSN (local runs, tests) Sentry stays off and nothing is sent.
export function initSentry() {
  if (!SENTRY_DSN) return;
  Sentry.init({
    dsn: SENTRY_DSN,
    environment: APP_ENV,
    tracesSampleRate: APP_ENV === "production" ? 0.2 : 1,
    sendDefaultPii: false,
    ...SCRUB_HOOKS,
  });
}

export { Sentry };
