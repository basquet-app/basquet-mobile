import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toBasket } from "@/api/mappers";
import type { BasketDto } from "@/api/types";
import type { Stock, StockColor } from "@/types/stock";

export type NewBasket = { name: string; description?: string; weights: { ticker: string; weight: number }[] };

// Every live stock for the picker, with the given tickers first; colours follow the order.
export function stockPool(stocks: Record<string, Stock>, first: string[]): Stock[] {
  const order = [...first, ...Object.keys(stocks).filter((t) => !first.includes(t))];
  return order.flatMap((ticker, i) => (stocks[ticker] ? [{ ...stocks[ticker], color: ((i % 6) + 1) as StockColor }] : []));
}

function useSaveBasket() {
  const client = useQueryClient();
  return async (path: string, body: unknown) => {
    const { basket } = await api<{ basket: BasketDto }>(path, { method: "POST", body });
    await client.invalidateQueries({ queryKey: ["baskets"] });
    return toBasket(basket);
  };
}

// Your own basket, curated by you; weights are whole percents that add up to 100.
export function useCreateBasket() {
  const save = useSaveBasket();
  return (draft: NewBasket) => save("/baskets", { ...draft, description: draft.description || undefined });
}

// A copy of someone's basket with the same weights, curated by you.
export function useCopyBasket() {
  const save = useSaveBasket();
  return (basketId: string) => save(`/baskets/${basketId}/copy`, {});
}
