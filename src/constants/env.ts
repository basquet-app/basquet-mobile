// Values from .env (EXPO_PUBLIC_* is inlined at build time). See .env.example.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";
export const PRIVY_APP_ID = process.env.EXPO_PUBLIC_PRIVY_APP_ID ?? "";
export const PRIVY_CLIENT_ID = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID ?? "";
// The key quorum people add to their wallet so Basquet can place their trades; empty while trades are simulated.
export const PRIVY_SIGNER_ID = process.env.EXPO_PUBLIC_PRIVY_SIGNER_ID ?? "";
// The Privy policy that limits that key to swaps on the Aerodrome routers and capped USDC sends (backend: npm run privy:policy).
// Without it the key would be added unrestricted, so trading refuses to turn on (enable-trading.ts).
export const PRIVY_POLICY_ID = process.env.EXPO_PUBLIC_PRIVY_POLICY_ID ?? "";
// Development only: a seeded handle (e.g. niabuilds) to sign in as without Privy; needs ENABLE_DEV_AUTH on the backend.
export const DEV_SIGN_IN_AS = process.env.EXPO_PUBLIC_DEV_SIGN_IN_AS ?? "";
export const SENTRY_DSN = process.env.EXPO_PUBLIC_SENTRY_DSN ?? "";
export const POSTHOG_KEY = process.env.EXPO_PUBLIC_POSTHOG_KEY ?? "";
export const POSTHOG_HOST = process.env.EXPO_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
export const APP_ENV = process.env.EXPO_PUBLIC_APP_ENV ?? "development";
// The web app: basket and gift links shared from the phone open here.
export const APP_URL = (process.env.EXPO_PUBLIC_APP_URL ?? "https://app.basquet.trade").replace(/\/$/, "");
// The marketing site, which hosts the Privacy policy and Terms.
export const LANDING_URL = (process.env.EXPO_PUBLIC_LANDING_URL ?? "https://basquet.trade").replace(/\/$/, "");
// One setting, changed together with the domain.
export const SUPPORT_EMAIL = process.env.EXPO_PUBLIC_SUPPORT_EMAIL ?? "help@basquet.trade";
