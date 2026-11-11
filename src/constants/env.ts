// Values from .env (EXPO_PUBLIC_* is inlined at build time). See .env.example.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";
export const PRIVY_APP_ID = process.env.EXPO_PUBLIC_PRIVY_APP_ID ?? "";
export const PRIVY_CLIENT_ID = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID ?? "";
