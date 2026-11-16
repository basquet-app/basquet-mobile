import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { SearchDto, SearchHitDto } from "@/api/types";
import type { Person } from "@/types/person";
import type { AllocationItem } from "@/types/stock";

export type SearchHit = {
  /** For people: their photo, or initials when there is none. */
  person?: Person;
  id: string;
  kind: "basket" | "stock" | "person";
  title: string;
  caption: string;
  href: string;
  change?: number;
  items: AllocationItem[];
};

const NONE: SearchHit[] = [];

const toHit = (h: SearchHitDto): SearchHit => ({ ...h, items: h.items ?? [] });
const personHit = (p: Person): SearchHit => ({ id: `person:${p.handle}`, kind: "person", title: p.name, caption: `@${p.handle}`, href: `/people/${p.handle}`, items: [], person: p });

// Baskets, stocks and people that match; an empty query returns what's trending.
export function useSearch(query: string): { hits: SearchHit[]; loading: boolean } {
  const q = query.trim();
  const result = useQuery({
    queryKey: ["search", q],
    queryFn: async () => {
      const dto = await api<SearchDto>(`/search?q=${encodeURIComponent(q)}`);
      return [...dto.baskets.map(toHit), ...dto.stocks.map(toHit), ...dto.people.map(personHit)];
    },
    placeholderData: (previous) => previous,
  });
  return { hits: result.data ?? NONE, loading: result.isFetching };
}
