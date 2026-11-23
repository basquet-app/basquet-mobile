import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { Person } from "@/types/person";

const NO_PEOPLE: Person[] = [];

export const followingQuery = { queryKey: ["following"], queryFn: async () => (await api<{ people: Person[] }>("/me/following")).people };

export function useFollowingPeople(): Person[] {
  return useQuery(followingQuery).data ?? NO_PEOPLE;
}

// Handles of people you follow.
export function useFollowing(): string[] {
  return useFollowingPeople().map((p) => p.handle);
}

// Follow or unfollow; the list updates straight away and rolls back if the server says no. Resolves to whether you now follow them.
export function useToggleFollow() {
  const client = useQueryClient();
  return async (person: Person) => {
    const before = client.getQueryData<Person[]>(followingQuery.queryKey) ?? [];
    const following = before.some((p) => p.handle === person.handle);
    client.setQueryData(followingQuery.queryKey, following ? before.filter((p) => p.handle !== person.handle) : [...before, person]);
    try {
      await api(`/users/${encodeURIComponent(person.handle)}/follow`, { method: following ? "DELETE" : "PUT" });
    } catch (error) {
      client.setQueryData(followingQuery.queryKey, before);
      throw error;
    }
    client.invalidateQueries({ queryKey: ["profile", person.handle] });
    client.invalidateQueries({ queryKey: ["feed", "following"] });
    return !following;
  };
}
