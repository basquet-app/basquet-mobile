import { usePrivy } from "@/lib/privy";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toMoney } from "@/api/mappers";
import type { MeDto } from "@/api/types";
import type { Person } from "@/types/person";
import type { NotificationPrefKey } from "@/constants/notification-prefs";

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

export async function updateProfile(changes: { handle?: string; name?: string; alerts?: boolean; notifications?: Partial<Record<NotificationPrefKey, boolean>> }) {
  return (await api<{ user: MeDto }>("/me", { method: "PATCH", body: changes })).user;
}

// Price-move alerts are on unless you turned them off (an older backend doesn't say).
export function useAlerts() {
  return useMe()?.alerts ?? true;
}

// Each other kind of notice is on unless you turned it off.
export function useNotificationPrefs() {
  return useMe()?.notifications ?? {};
}

// Flips a notification switch straight away and rolls back if the server says no.
function useSetOnMe<T>(apply: (me: MeDto, value: T) => MeDto, save: (value: T) => Promise<unknown>) {
  const client = useQueryClient();
  return async (value: T) => {
    const before = client.getQueryData<MeDto>(meQuery.queryKey);
    if (before) client.setQueryData(meQuery.queryKey, apply(before, value));
    try {
      await save(value);
    } catch (error) {
      client.setQueryData(meQuery.queryKey, before);
      throw error;
    }
  };
}

export const useSetAlerts = () => useSetOnMe<boolean>((me, alerts) => ({ ...me, alerts }), (alerts) => updateProfile({ alerts }));

export const useSetNotificationPref = () =>
  useSetOnMe<[NotificationPrefKey, boolean]>(
    (me, [kind, on]) => ({ ...me, notifications: { ...me.notifications, [kind]: on } }),
    ([kind, on]) => updateProfile({ notifications: { [kind]: on } }),
  );
