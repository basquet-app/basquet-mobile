// Values from .env (EXPO_PUBLIC_* is inlined at build time). See .env.example.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";
export const PRIVY_APP_ID = process.env.EXPO_PUBLIC_PRIVY_APP_ID ?? "";
export const PRIVY_CLIENT_ID = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID ?? "";
export const SENTRY_DSN = process.env.EXPO_PUBLIC_SENTRY_DSN ?? "";
export const POSTHOG_KEY = process.env.EXPO_PUBLIC_POSTHOG_KEY ?? "";
export const POSTHOG_HOST = process.env.EXPO_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
export const APP_ENV = process.env.EXPO_PUBLIC_APP_ENV ?? "development";
// The marketing site, which hosts the Privacy policy and Terms.
export const LANDING_URL = process.env.EXPO_PUBLIC_LANDING_URL ?? "https://basquet.app";
