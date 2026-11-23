import { useQueries, useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toBasket, toStock } from "@/api/mappers";
import type { BasketDto, HistoryDto, StockDto } from "@/api/types";
import { ASSET_RANGES as SERIES_PERIODS, LIVE_MS, pointTimes, rangeQuery } from "@/lib/chart-ranges";
import { priceStreamLive, toStockMap } from "./price-stream";
import type { Basket } from "@/types/basket";
import type { Stock } from "@/types/stock";

const NONE: Basket[] = [];
const NO_STOCKS: Record<string, Stock> = {};

export const basketsQuery = {
  queryKey: ["baskets"],
  queryFn: async () => (await api<{ baskets: BasketDto[] }>("/baskets")).baskets.map(toBasket),
};

export const stocksQuery = {
  queryKey: ["stocks"],
  queryFn: async () => toStockMap(await api<{ stocks: StockDto[] }>("/stocks")),
  // Prices arrive over the live stream; polling is only the fallback while the stream is down.
  refetchInterval: () => (priceStreamLive() ? false : LIVE_MS),
};

export function useBaskets(): Basket[] {
  return useQuery(basketsQuery).data ?? NONE;
}

// From the list when it's loaded (it always is after sign-in); otherwise fetched on its own.
// Baskets missing from the boot catalog (e.g. unlisted) load one by one.
const basketQuery = (id: string, enabled: boolean) => ({
  queryKey: ["basket", id],
  queryFn: async () => toBasket((await api<{ basket: BasketDto }>(`/baskets/${encodeURIComponent(id)}`)).basket),
  enabled: enabled && !!id,
});

export function useBasket(id: string): Basket | undefined {
  const listed = useBaskets().find((b) => b.id === id);
  const single = useQuery(basketQuery(id, !listed));
  return listed ?? single.data;
}

// The basket link didn't resolve (removed or mistyped), so the screen can say so instead of loading forever.
export function useBasketMissing(id: string): boolean {
  const listed = useBaskets().some((b) => b.id === id);
  return useQuery(basketQuery(id, !listed)).isError && !listed;
}

export function useStocks(): Record<string, Stock> {
  return useQuery(stocksQuery).data ?? NO_STOCKS;
}

// Each period's growth of $100, for the basket chart: the backend sends an index that starts at 1. A period still loading is undefined.
export function useBasketSeries(id: string): Record<string, number[] | undefined> {
  const results = useQueries({
    queries: SERIES_PERIODS.map((period) => ({
      queryKey: ["basket-history", id, period],
      queryFn: () => api<HistoryDto>(`/baskets/${encodeURIComponent(id)}/history?period=${period}`),
      ...rangeQuery(period),
    })),
  });
  return Object.fromEntries(SERIES_PERIODS.map((period, i) => [period, results[i].isPending ? undefined : (results[i].data?.points ?? []).map((p) => Number(p.value) * 100)]));
}

// The day (or time, on 1H and 1D) of each point in useBasketSeries (same queries, so no extra requests), to place the B and S marks.
export function useBasketSeriesDays(id: string): Record<string, string[] | undefined> {
  const results = useQueries({ queries: SERIES_PERIODS.map((period) => ({ queryKey: ["basket-history", id, period], queryFn: () => api<HistoryDto>(`/baskets/${encodeURIComponent(id)}/history?period=${period}`), ...rangeQuery(period) })) });
  return Object.fromEntries(SERIES_PERIODS.map((period, i) => [period, pointTimes(results[i].data?.points)]));
}

export const basketsBy = (baskets: Basket[], handle: string) => baskets.filter((b) => b.curator.handle === handle);

export const basketsByIds = (baskets: Basket[], ids: string[]) => ids.flatMap((id) => baskets.find((b) => b.id === id) ?? []);

// Most-held baskets first, skipping any the caller already owns.
// Basket of the week first, then the most-held, skipping any you own.
export const trendingBaskets = (baskets: Basket[], limit: number, exclude: string[] = []) =>
  baskets
    .filter((b) => !exclude.includes(b.id))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.holders - a.holders)
    .slice(0, limit);

// The basket's stocks with today's price and move, coloured by their place in the basket.
export function basketStocks(basket: Basket, stocks: Record<string, Stock>): Stock[] {
  return basket.allocation.flatMap((item) => (stocks[item.label] ? [{ ...stocks[item.label], color: item.color ?? 1 }] : []));
}

export const stockName = (stocks: Record<string, Stock>, ticker: string) => stocks[ticker]?.name ?? ticker;
