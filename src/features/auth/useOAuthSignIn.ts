import { useState } from "react";
import { useLoginWithOAuth } from "@/lib/privy";
import { track } from "@/lib/observability/analytics";

export type OAuthProvider = "apple" | "google";

const NAMES: Record<OAuthProvider, string> = { apple: "Apple", google: "Google" };

// Closing Apple's sheet or Google's browser is a choice, not an error.
const cancelled = (e: unknown) => {
  const code = (e as { code?: string } | null)?.code;
  return code === "ERR_REQUEST_CANCELED" || /cancel|dismiss/i.test(e instanceof Error ? e.message : String(e ?? ""));
};

// Apple uses iOS's own sheet and Google a browser sheet that returns on basquet:///sign-in. Once Privy has the user,
// AuthBridge sets up the wallet and trading exactly as it does after an email code.
export function useOAuthSignIn() {
  const { login } = useLoginWithOAuth();
  const [pending, setPending] = useState<OAuthProvider | null>(null);
  const [error, setError] = useState<string>();

  const signIn = async (provider: OAuthProvider) => {
    setError(undefined);
    setPending(provider);
    try {
      const user = await login({ provider, redirectUri: "/sign-in" });
      if (user) track("signed_in", { method: provider });
    } catch (e) {
      if (!cancelled(e)) setError(`Couldn’t sign in with ${NAMES[provider]}. Try again, or use your email.`);
    } finally {
      setPending(null);
    }
  };

  return { signIn, pending, error };
}
