import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError, api } from "@/api/client";
import { useIsGuest } from "@/features/auth/guest";
import type { HeldPosition } from "@/types/rebalance";

// Your position in one basket: drift, target weights and any weights update waiting; null when you don't hold it.
export function useHeldPosition(basketId: string) {
  const guest = useIsGuest();
  return useQuery({
    queryKey: ["position", basketId],
    enabled: !guest,
    queryFn: async () => {
      try {
        return (await api<{ position: HeldPosition }>(`/baskets/${basketId}/position`)).position;
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) return null;
        throw error;
      }
    },
  }).data ?? null;
}

// The maker's new weights as whole percents adding to 100; holders are told and choose whether to follow.
export function useUpdateWeights() {
  const client = useQueryClient();
  return async (basketId: string, weights: { ticker: string; weight: number }[], note?: string) => {
    const res = await api<{ version: number }>(`/baskets/${basketId}/weights`, { method: "PUT", body: { weights, ...(note ? { note } : {}) } });
    for (const key of ["baskets", "basket", "position"]) client.invalidateQueries({ queryKey: [key] });
    return res;
  };
}
