import { usePrivy } from "@privy-io/expo";
import { Redirect } from "expo-router";
import type { ComponentType } from "react";

// Signed out, you can look around the whole app; anything that acts asks you to sign in.
export function useIsGuest() {
  return !usePrivy().user;
}

// For screens that only exist to act (buy, gift, deposit, build, Ask): a guest who lands on one goes to sign-in instead.
export function guestGated<P extends object>(Screen: ComponentType<P>) {
  return function GuestGated(props: P) {
    return useIsGuest() ? <Redirect href="/sign-in" /> : <Screen {...props} />;
  };
}
