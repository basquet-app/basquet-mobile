import { useQueryClient } from "@tanstack/react-query";
import { api, newIdempotencyKey } from "@/api/client";
import type { OrderDto } from "@/api/types";
import { track } from "@/lib/observability/analytics";

const POLL_MS = 1200;
// Stop waiting after about a minute; the order keeps settling in the background and shows up in Portfolio.
const MAX_POLLS = 50;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type PlaceOrder = { kind: OrderDto["kind"]; basketId: string; ticker?: string; amount?: number | "all" };

// Places the order (one idempotency key per tap, so a retry can't buy twice), then polls until it fills or fails.
export function usePlaceOrder() {
  const client = useQueryClient();
  return async ({ kind, basketId, ticker, amount }: PlaceOrder): Promise<OrderDto> => {
    const body = { kind, basketId, ticker, ...(amount !== undefined ? { amount: amount === "all" ? "all" : amount.toFixed(2) } : {}) };
    let { order } = await api<{ order: OrderDto }>("/orders", { method: "POST", body, idempotencyKey: newIdempotencyKey() });
    for (let i = 0; i < MAX_POLLS && (order.status === "created" || order.status === "submitted"); i++) {
      await wait(POLL_MS);
      ({ order } = await api<{ order: OrderDto }>(`/orders/${order.id}`));
    }
    track(`order_${order.status}`, { kind, basket_id: basketId, ticker: ticker ?? null });
    for (const key of ["portfolio", "me", "portfolio-history", "notifications", "activity", "holders", "holdings"]) client.invalidateQueries({ queryKey: [key] });
    return order;
  };
}

// A weekly or monthly buy of this basket, run by the backend's scheduler.
export function useStartRecurring() {
  const client = useQueryClient();
  return async ({ basketId, amount, cadence }: { basketId: string; amount: number; cadence: "weekly" | "monthly" }) => {
    await api("/recurring", { method: "POST", body: { basketId, amount: amount.toFixed(2), cadence } });
    client.invalidateQueries({ queryKey: ["recurring"] });
  };
}

export function useSetRecurringPaused() {
  const client = useQueryClient();
  return async (id: string, paused: boolean) => {
    await api(`/recurring/${id}`, { method: "PATCH", body: { status: paused ? "paused" : "active" } });
    client.invalidateQueries({ queryKey: ["recurring"] });
  };
}

// Local and test only: credits USDC without real money (the backend refuses it in production).
export function useDevDeposit() {
  const client = useQueryClient();
  return async (amount: number) => {
    await api("/dev/deposits", { method: "POST", body: { amount: amount.toFixed(2), reference: `app-${newIdempotencyKey()}` }, idempotencyKey: newIdempotencyKey() });
    client.invalidateQueries({ queryKey: ["portfolio"] });
    client.invalidateQueries({ queryKey: ["me"] });
  };
}

// Rebalance every basket you hold back to its target weights; each runs as its own order in the background.
export function useRebalanceAll() {
  const place = usePlaceOrder();
  return (basketIds: string[]) => Promise.all(basketIds.map((basketId) => place({ kind: "rebalance", basketId })));
}
