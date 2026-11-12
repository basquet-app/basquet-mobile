import { usePrivy } from "@privy-io/expo";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toMoney } from "@/api/mappers";
import type { MeDto } from "@/api/types";
import type { Person } from "@/types/person";

const NOBODY: Person = { name: "Guest", handle: "" };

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

export async function updateProfile(changes: { handle?: string; name?: string; alerts?: boolean }) {
  return (await api<{ user: MeDto }>("/me", { method: "PATCH", body: changes })).user;
}

// Price-move alerts are on unless you turned them off (an older backend doesn't say).
export function useAlerts() {
  return useMe()?.alerts ?? true;
}

// Flips price-move alerts straight away and rolls back if the server says no.
export function useSetAlerts() {
  const client = useQueryClient();
  return async (alerts: boolean) => {
    const before = client.getQueryData<MeDto>(meQuery.queryKey);
    if (before) client.setQueryData(meQuery.queryKey, { ...before, alerts });
    try {
      await updateProfile({ alerts });
    } catch (error) {
      client.setQueryData(meQuery.queryKey, before);
      throw error;
    }
  };
}
