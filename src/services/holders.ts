import { useQuery } from "@tanstack/react-query";
import { toBasket } from "@/api/mappers";
import { apiOr } from "@/api/optional";
import type { BasketDto } from "@/api/types";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";

const NO_PEOPLE: Person[] = [];
const NO_BASKETS: Basket[] = [];
const NOBODY = { count: 0, people: NO_PEOPLE };

export const holdersQuery = (basketId: string, scope: "everyone" | "following") => ({
  queryKey: ["holders", basketId, scope],
  // A query must never resolve to undefined (React Query throws), so a reply without people reads as nobody.
  queryFn: async () => (await apiOr<{ count: number; people?: Person[] }>(`/baskets/${encodeURIComponent(basketId)}/holders?scope=${scope}`, NOBODY)).people ?? NO_PEOPLE,
  enabled: !!basketId,
});

export const holdingsQuery = (handle: string) => ({
  queryKey: ["holdings", handle],
  queryFn: async () => (await apiOr<{ baskets: BasketDto[] }>(`/users/${encodeURIComponent(handle)}/holdings`, { baskets: [] })).baskets.map(toBasket),
  enabled: !!handle,
});

// People you follow who hold this basket, closest first.
export function useFriendsHolding(basketId: string): Person[] {
  return useQuery(holdersQuery(basketId, "following")).data ?? NO_PEOPLE;
}

// A few of the people who hold this basket.
export function useHolders(basketId: string): Person[] {
  return useQuery(holdersQuery(basketId, "everyone")).data ?? NO_PEOPLE;
}

// The baskets someone holds (never how much).
export function useHoldings(handle: string): Basket[] {
  return useQuery(holdingsQuery(handle)).data ?? NO_BASKETS;
}

// True until their holdings first arrive.
export function useHoldingsPending(handle: string) {
  return useQuery(holdingsQuery(handle)).isPending;
}
