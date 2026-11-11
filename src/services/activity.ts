import { useQuery } from "@tanstack/react-query";
import { toActivity } from "@/api/mappers";
import { apiOr } from "@/api/optional";
import type { ActivityDto } from "@/api/types";

export const activityQuery = {
  queryKey: ["activity"],
  queryFn: async () => (await apiOr<{ items: ActivityDto[] }>("/activity", { items: [] })).items.map(toActivity),
};

// Your buys, sells, deposits and gifts, newest first.
export function useActivity() {
  const result = useQuery(activityQuery);
  return { items: result.data ?? [], loading: result.isPending };
}
