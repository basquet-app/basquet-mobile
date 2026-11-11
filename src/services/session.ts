import { usePrivy } from "@privy-io/expo";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toMoney } from "@/api/mappers";
import type { MeDto } from "@/api/types";
import type { Person } from "@/types/person";

const NOBODY: Person = { name: "", handle: "" };

export const meQuery = { queryKey: ["me"], queryFn: async () => (await api<{ user: MeDto }>("/me")).user };

export function useMe() {
  return useQuery(meQuery).data;
}

// You, as the rest of the app shows people: name, handle and photo.
export function useCurrentUser(): Person {
  const me = useMe();
  return me ? { name: me.name, handle: me.handle, avatar: me.avatar } : NOBODY;
}

export function useCash() {
  return toMoney(useMe()?.cash);
}

export function useWalletAddress() {
  return useMe()?.walletAddress ?? null;
}

// The email you signed in with, from Privy.
export function useAccountEmail() {
  const { user } = usePrivy();
  const email = user?.linked_accounts.find((a) => a.type === "email");
  return email && "address" in email ? email.address : "";
}

export async function updateProfile(changes: { handle?: string; name?: string }) {
  return (await api<{ user: MeDto }>("/me", { method: "PATCH", body: changes })).user;
}
