import { identify, resetAnalytics } from "./analytics";
import { Sentry } from "./sentry";

// Both tools key on the Privy user ID only; no email or wallet leaves the app.
export function setObservedUser(userId: string | undefined) {
  if (userId) {
    identify(userId);
    Sentry.setUser({ id: userId });
    return;
  }
  resetAnalytics();
  Sentry.setUser(null);
}
