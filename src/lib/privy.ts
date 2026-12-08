import * as Privy from "@privy-io/expo";
import * as PrivyUI from "@privy-io/expo/ui";
import { DEV_SIGN_IN_AS, PRIVY_APP_ID } from "@/constants/env";

// Without Privy keys, a development build runs as a guest (so every screen can be opened and screenshotted) instead of
// stopping at "Sign-in isn't set up". Production builds always need the keys. Tests mock Privy itself.
export const PRIVY_ENABLED = !!PRIVY_APP_ID || process.env.NODE_ENV === "test";
export const GUEST_MODE_ONLY = !PRIVY_ENABLED && __DEV__;

// A seeded demo person (dev builds with EXPO_PUBLIC_DEV_SIGN_IN_AS), or a guest.
const demo = GUEST_MODE_ONLY && DEV_SIGN_IN_AS ? { id: `seed:${DEV_SIGN_IN_AS}`, linked_accounts: [] } : null;
const guest = {
  user: demo,
  isReady: true,
  getAccessToken: async () => (demo ? `dev:${demo.id}` : null),
  logout: async () => {},
} as unknown as ReturnType<typeof Privy.usePrivy>;
const noLink = { link: async () => undefined, state: { status: "initial" } } as unknown as ReturnType<typeof Privy.useLinkWithOAuth>;

// Chosen once at load, so each component always calls the same hook.
export const usePrivy: typeof Privy.usePrivy = PRIVY_ENABLED ? Privy.usePrivy : () => guest;
export const useLinkWithOAuth: typeof Privy.useLinkWithOAuth = PRIVY_ENABLED ? Privy.useLinkWithOAuth : () => noLink;
const noUnlink = { unlinkOAuth: async () => null } as unknown as ReturnType<typeof Privy.useUnlinkOAuth>;
export const useUnlinkOAuth: typeof Privy.useUnlinkOAuth = PRIVY_ENABLED ? Privy.useUnlinkOAuth : () => noUnlink;
const noSigners = { addSigners: async () => ({ user: null }), removeSigners: async () => ({ user: null }) } as unknown as ReturnType<typeof Privy.useSigners>;
export const useSigners: typeof Privy.useSigners = PRIVY_ENABLED ? Privy.useSigners : () => noSigners;
const noWallet = { wallets: [], create: async () => undefined } as unknown as ReturnType<typeof Privy.useEmbeddedEthereumWallet>;
export const useEmbeddedEthereumWallet: typeof Privy.useEmbeddedEthereumWallet = PRIVY_ENABLED ? Privy.useEmbeddedEthereumWallet : () => noWallet;
// Card, Apple Pay and Google Pay funding through the onramps enabled in the Privy Dashboard; its sheet draws in PrivyElements.
const noFund = { fundWallet: async () => {} } as ReturnType<typeof PrivyUI.useFundWallet>;
export const useFundWallet: typeof PrivyUI.useFundWallet = PRIVY_ENABLED ? PrivyUI.useFundWallet : () => noFund;
// Signing a trade on the phone (see services/sign-trade). Guest builds never get a trade to sign.
const noClient = null as unknown as ReturnType<typeof Privy.usePrivyClient>;
export const usePrivyClient: typeof Privy.usePrivyClient = PRIVY_ENABLED ? Privy.usePrivyClient : () => noClient;
export const useSignMessage: typeof PrivyUI.useSignMessage = PRIVY_ENABLED ? PrivyUI.useSignMessage : () => ({ signMessage: async () => { throw new Error("Sign in to withdraw."); } });
export const PrivyElements = PrivyUI.PrivyElements;
export const useLoginWithEmail = Privy.useLoginWithEmail;
const noOAuth = { login: async () => undefined, state: { status: "initial" } } as unknown as ReturnType<typeof Privy.useLoginWithOAuth>;
export const useLoginWithOAuth: typeof Privy.useLoginWithOAuth = PRIVY_ENABLED ? Privy.useLoginWithOAuth : () => noOAuth;
export const PrivyProvider = Privy.PrivyProvider;
