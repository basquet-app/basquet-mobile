import { useQueries, useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toMoney, toRecurring } from "@/api/mappers";
import type { HistoryDto, PortfolioDto, RecurringDto } from "@/api/types";
import type { Basket } from "@/types/basket";
import type { Portfolio, PortfolioPosition, Trade } from "@/types/portfolio";
import { useIsGuest } from "@/features/auth/guest";
import { CHART_RANGES as PERIODS, CHART_REFRESH_MS, pointTimes, rangeQuery } from "@/lib/chart-ranges";
import type { AllocationItem, Stock } from "@/types/stock";
import { basketStocks, useBaskets, useStocks } from "./catalog";

// By stock shows the five biggest holdings, then the rest as one "Other" slice.
const TOP_STOCKS = 5;

// Once a minute while open (trades, deposits and gifts refresh it at once on their own), not every 15 seconds.
export const portfolioQuery = { queryKey: ["portfolio"], queryFn: () => api<PortfolioDto>("/portfolio"), refetchInterval: CHART_REFRESH_MS };
export const recurringQuery = { queryKey: ["recurring"], queryFn: async () => (await api<{ recurring: RecurringDto[] }>("/recurring")).recurring.map(toRecurring) };

export function usePortfolio(): Portfolio {
  // Signed out there's no portfolio to ask for, so Home shows zeros instead of a "couldn't load" error.
  const enabled = !useIsGuest();
  const { data: dto, isError, refetch } = useQuery({ ...portfolioQuery, enabled });
  const recurring = useQuery({ ...recurringQuery, enabled }).data ?? [];
  return {
    value: toMoney(dto?.total),
    invested: toMoney(dto?.invested),
    change: toMoney(dto?.change),
    changePct: dto?.changePct ?? 0,
    balance: toMoney(dto?.cash),
    positions: (dto?.positions ?? []).map((p) => ({ basketId: p.basketId, value: toMoney(p.value), cost: toMoney(p.cost), boughtAt: p.boughtAt ?? null, trades: p.trades ?? [], returnPct: p.returnPct, weight: p.weight, driftBps: p.driftBps ?? null })),
    recurring,
    retry: isError && !dto ? () => void refetch() : undefined,
  };
}

export function usePositions(): (PortfolioPosition & { basket: Basket })[] {
  const { positions } = usePortfolio();
  const baskets = useBaskets();
  return positions.flatMap((p) => {
    const basket = baskets.find((b) => b.id === p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
}

// Every day you bought or sold this basket, even if you've since sold it all, for the B and S marks on its chart.
const NO_TRADES: Record<string, Trade[]> = {};

function useTradeHistory() {
  const enabled = !useIsGuest();
  return useQuery({ ...portfolioQuery, enabled }).data?.tradeHistory ?? NO_TRADES;
}

export function useTradeDays(basketId: string) {
  return useTradeHistory()[basketId] ?? [];
}

// Every basket's trades, for the B, S and G marks on the portfolio chart.
export function useAllTrades(): Trade[] {
  return Object.values(useTradeHistory()).flat();
}

// Trades of the baskets holding this stock, for the marks on its chart.
export function useStockTrades(ticker: string): Trade[] {
  const history = useTradeHistory();
  const holding = useBaskets().filter((b) => b.allocation.some((a) => a.label === ticker));
  return holding.flatMap((b) => history[b.id] ?? []);
}

export function useHeldPosition(basketId: string) {
  return usePortfolio().positions.find((p) => p.basketId === basketId);
}

export function useHeldValue(basketId: string) {
  return usePortfolio().positions.find((p) => p.basketId === basketId)?.value;
}

export function useExposure(): AllocationItem[] {
  const exposure = useQuery(portfolioQuery).data?.exposure ?? [];
  const top = exposure.slice(0, TOP_STOCKS).map((e) => ({ label: e.ticker, weight: Math.round(e.weight) }));
  const rest = exposure.slice(TOP_STOCKS).reduce((sum, e) => sum + e.weight, 0);
  return rest > 0 ? [...top, { label: "Other", weight: Math.round(rest), color: "other" as const }] : top;
}

const usePortfolioHistory = () =>
  useQueries({
    queries: PERIODS.map((period) => ({ queryKey: ["portfolio-history", period], queryFn: () => api<HistoryDto>(`/portfolio/history?period=${period}`), ...rangeQuery(period) })),
  });

// What you hold, day by day, for each chart range; undefined while that range loads.
export function usePortfolioSeries(): Record<string, number[] | undefined> {
  const results = usePortfolioHistory();
  return Object.fromEntries(PERIODS.map((period, i) => [period, results[i].isPending ? undefined : (results[i].data?.points ?? []).map((p) => Number(p.value))]));
}

// The day (or time, on 1H and 1D) of each point in usePortfolioSeries, from the same queries.
export function usePortfolioSeriesDays(): Record<string, string[] | undefined> {
  const results = usePortfolioHistory();
  return Object.fromEntries(PERIODS.map((period, i) => [period, pointTimes(results[i].data?.points)]));
}

// The stocks inside your baskets that moved most today, biggest swing first.
export function useTodaysMovers(limit = 4): Stock[] {
  const positions = usePositions();
  const stocks = useStocks();
  const seen = new Map<string, Stock>();
  positions.forEach((p) => basketStocks(p.basket, stocks).forEach((s) => seen.set(s.ticker, s)));
  return [...seen.values()].sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, limit);
}
