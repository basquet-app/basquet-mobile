// Values from .env (EXPO_PUBLIC_* is inlined at build time). See .env.example.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";
export const PRIVY_APP_ID = process.env.EXPO_PUBLIC_PRIVY_APP_ID ?? "";
export const PRIVY_CLIENT_ID = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID ?? "";
// The key quorum people add to their wallet so Basquet can place their trades; empty while trades are simulated.
export const PRIVY_SIGNER_ID = process.env.EXPO_PUBLIC_PRIVY_SIGNER_ID ?? "";
// Development only: a seeded handle (e.g. niabuilds) to sign in as without Privy; needs ENABLE_DEV_AUTH on the backend.
export const DEV_SIGN_IN_AS = process.env.EXPO_PUBLIC_DEV_SIGN_IN_AS ?? "";
export const SENTRY_DSN = process.env.EXPO_PUBLIC_SENTRY_DSN ?? "";
export const POSTHOG_KEY = process.env.EXPO_PUBLIC_POSTHOG_KEY ?? "";
export const POSTHOG_HOST = process.env.EXPO_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
export const APP_ENV = process.env.EXPO_PUBLIC_APP_ENV ?? "development";
// The marketing site, which hosts the Privacy policy and Terms.
export const LANDING_URL = process.env.EXPO_PUBLIC_LANDING_URL ?? "https://basquet.app";
