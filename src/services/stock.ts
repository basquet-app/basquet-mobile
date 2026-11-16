import { useQueries } from "@tanstack/react-query";
import { api } from "@/api/client";
import { ASSET_RANGES as PERIODS, pointTimes, rangeQuery } from "@/lib/chart-ranges";
import type { Basket } from "@/types/basket";


type StockHistoryDto = { points: { day: string; at?: string; price: string }[] };

const useStockHistory = (ticker: string) =>
  useQueries({
    queries: PERIODS.map((period) => ({
      queryKey: ["stock-history", ticker, period],
      queryFn: () => api<StockHistoryDto>(`/stocks/${encodeURIComponent(ticker)}/history?period=${period}`),
      enabled: !!ticker,
      ...rangeQuery(period),
    })),
  });

// One stock's share price over each range, in dollars; undefined for a range still loading.
export function useStockSeries(ticker: string): Record<string, number[] | undefined> {
  const results = useStockHistory(ticker);
  return Object.fromEntries(PERIODS.map((period, i) => [period, results[i]?.isPending ? undefined : (results[i]?.data?.points ?? []).map((p) => Number(p.price))]));
}

// The day (or time, on 1H and 1D) of each point in useStockSeries, from the same queries.
export function useStockSeriesDays(ticker: string): Record<string, string[] | undefined> {
  const results = useStockHistory(ticker);
  return Object.fromEntries(PERIODS.map((period, i) => [period, pointTimes(results[i]?.data?.points)]));
}

// Baskets holding a stock, the biggest share of it first.
export const basketsWith = (baskets: Basket[], ticker: string) =>
  baskets
    .map((b) => ({ basket: b, weight: b.allocation.find((a) => a.label === ticker)?.weight ?? 0 }))
    .filter((x) => x.weight > 0)
    .sort((a, b) => b.weight - a.weight);
