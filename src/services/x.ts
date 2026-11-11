import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { MeDto } from "@/api/types";
import { meQuery, useMe } from "./session";

// Your X handle once it's synced from Privy, or null.
export function useXHandle() {
  return useMe()?.xHandle ?? null;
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
