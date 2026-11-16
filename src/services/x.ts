import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { MeDto } from "@/api/types";
import { meQuery, useMe } from "./session";

// Your X handle once it's synced from Privy, or null.
export function useXHandle() {
  return useMe()?.xHandle ?? null;
}

// Clears the handle (and X's picture, if it was the profile photo) after the app unlinks X in Privy.
export function useForgetX() {
  const client = useQueryClient();
  return async () => {
    const { user } = await api<{ user: MeDto }>("/me/x", { method: "DELETE" });
    client.setQueryData(meQuery.queryKey, user);
  };
}

// The backend reads the linked X account from Privy itself (never from the app), then stores the handle and photo.
export function useSyncX() {
  const client = useQueryClient();
  return async () => {
    const { user } = await api<{ user: MeDto }>("/me/x/sync", { method: "POST" });
    client.setQueryData(meQuery.queryKey, user);
    return user.xHandle ?? null;
  };
}
