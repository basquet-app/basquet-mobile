import { useQueries } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { Basket } from "@/types/basket";

const PERIODS = ["1M", "6M", "1Y"] as const;

type StockHistoryDto = { points: { day: string; price: string }[] };

// One stock's share price over each range, in dollars; undefined for a range still loading.
export function useStockSeries(ticker: string): Record<string, number[] | undefined> {
  const results = useQueries({
    queries: PERIODS.map((period) => ({
      queryKey: ["stock-history", ticker, period],
      queryFn: () => api<StockHistoryDto>(`/stocks/${encodeURIComponent(ticker)}/history?period=${period}`),
      enabled: !!ticker,
    })),
  });
  return Object.fromEntries(PERIODS.map((period, i) => [period, results[i]?.isPending ? undefined : (results[i]?.data?.points ?? []).map((p) => Number(p.price))]));
}

// Baskets holding a stock, the biggest share of it first.
export const basketsWith = (baskets: Basket[], ticker: string) =>
  baskets
    .map((b) => ({ basket: b, weight: b.allocation.find((a) => a.label === ticker)?.weight ?? 0 }))
    .filter((x) => x.weight > 0)
    .sort((a, b) => b.weight - a.weight);
