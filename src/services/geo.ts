import { useQuery } from "@tanstack/react-query";
import { api, ApiError } from "@/api/client";

export type GeoReason = "blocked" | "unknown";
export type Location = { country: string | null; allowed: boolean; reason: GeoReason | null };

export const GEO_KEY = ["geo"];

// Where the backend thinks you are (from the network edge, never from the device). Checked at launch, before sign-in.
export const geoQuery = { queryKey: GEO_KEY, queryFn: () => api<Location>("/geo"), staleTime: 5 * 60_000 };

export function useLocation() {
  return useQuery(geoQuery);
}

// Any signed-in call answered with 451 means the backend's location gate refused it, wherever you were at launch.
export function blockedLocation(error: unknown): Location | null {
  if (!(error instanceof ApiError) || error.status !== 451) return null;
  return { country: null, allowed: false, reason: error.code === "region_blocked" ? "blocked" : "unknown" };
}
