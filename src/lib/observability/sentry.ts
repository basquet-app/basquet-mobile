import * as Sentry from "@sentry/react-native";
import { APP_ENV, SENTRY_DSN } from "@/constants/env";

// Without a DSN (local runs, tests) Sentry stays off and nothing is sent.
export function initSentry() {
  if (!SENTRY_DSN) return;
  Sentry.init({
    dsn: SENTRY_DSN,
    environment: APP_ENV,
    tracesSampleRate: APP_ENV === "production" ? 0.2 : 1,
    sendDefaultPii: false,
  });
}

export { Sentry };
