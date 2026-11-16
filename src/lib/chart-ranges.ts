// The chart ranges. Stocks and baskets skip ALL (their history starts with the catalog); the portfolio shows it.
export const CHART_RANGES = ["1H", "1D", "1M", "1Y", "ALL"] as const;
export const ASSET_RANGES = ["1H", "1D", "1M", "1Y"] as const;
export type ChartRange = (typeof CHART_RANGES)[number];

// Prices move every few seconds on Base; 15 seconds matches how often the server reads them.
export const LIVE_MS = 15_000;

export const isIntraday = (range: string) => range === "1H" || range === "1D";

// The short charts get a new point each minute, so they refresh once a minute while open; the longer ones change once a day.
export const CHART_REFRESH_MS = 60_000;
export const rangeQuery = (range: string) => (isIntraday(range) ? { refetchInterval: CHART_REFRESH_MS, staleTime: CHART_REFRESH_MS } : {});

// Each point's day, or its time on 1H and 1D, from a history response.
export const pointTimes = (points?: { day: string; at?: string }[]) => points?.map((p) => p.at ?? p.day);

const RANGE_MS: Record<string, number> = { "1H": 3_600_000, "1D": 86_400_000 };

// When a short range starts (now minus an hour or a day), as an ISO time; longer ranges don't need it.
export const rangeStart = (range: string, now = Date.now()) => (RANGE_MS[range] ? new Date(now - RANGE_MS[range]).toISOString() : undefined);

// What the change next to a chart covers: "Past hour", "Past day", "Past 1M".
export const pastLabel = (range: string) => (range === "1H" ? "Past hour" : range === "1D" ? "Past day" : `Past ${range}`);
