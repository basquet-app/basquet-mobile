import { useQueryClient } from "@tanstack/react-query";
import { api, newIdempotencyKey } from "@/api/client";
import { errorCode } from "@/api/optional";
import type { OrderDto } from "@/api/types";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { Sentry } from "@/lib/observability/sentry";
import { useSignTrade } from "./sign-trade";
import { useState } from "react";

const POLL_MS = 1200;
// Stop waiting after about a minute; the order keeps settling in the background and shows up in Portfolio.
const MAX_POLLS = 50;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// creatorFeeBps: the fee the buy screen showed (0 for none); the backend refuses the buy if it would charge more.
type PlaceOrder = { kind: OrderDto["kind"]; basketId: string; ticker?: string; amount?: number | "all"; targetVersion?: number; creatorFeeBps?: number };

export const isPending = (order: OrderDto) => order.status === "created" || order.status === "submitted";

// Polls an order until it fills or fails (a failed status check isn't a failed order, so it waits for the next one); an order
// still pending after about a minute is returned as pending. With sign, each trade waiting for the person's signature (a
// rebalance has two) is signed once as it appears; one that can't be signed is reported and expires on the server.
export async function waitForOrder(first: OrderDto, onProgress?: (order: OrderDto) => void, sign?: (order: OrderDto) => Promise<void>): Promise<OrderDto> {
  let order = first;
  const signed = new Set<string>();
  for (let i = 0; i < MAX_POLLS && isPending(order); i++) {
    const waiting = order.toSign?.executionId;
    if (order.id !== first.id) throw new Error("Unexpected order while waiting for confirmation");
    if (sign && waiting && !signed.has(waiting)) {
      signed.add(waiting);
      await sign(order).catch((error: unknown) => {
        track("trade_sign_failed", { kind: order.kind });
        Sentry.captureException(error, { tags: { where: "sign-trade" } });
      });
    }
    await wait(POLL_MS);
    order = (await api<{ order: OrderDto }>(`/orders/${encodeURIComponent(order.id)}`).catch(() => ({ order }))).order;
    onProgress?.(order);
  }
  return order;
}

// Everything that shows money or holdings, refetched once an order has settled.
export const ORDER_QUERIES = ["portfolio", "me", "portfolio-history", "notifications", "activity", "holders", "holdings", "position", "feed", "posts"];

// Places the order, then polls until it fills or fails. The caller owns the key: trying the same order again after a dropped
// connection reuses it and can't buy twice. A failed status check isn't a failed order, so it waits for the next one; an order
// still pending at the end is returned as pending.
export function usePlaceOrder() {
  const client = useQueryClient();
  const sign = useSignTrade();
  return async ({ kind, basketId, ticker, amount, targetVersion, creatorFeeBps }: PlaceOrder, idempotencyKey: string, onProgress?: (order: OrderDto) => void): Promise<OrderDto> => {
    const body = { kind, basketId, ticker, targetVersion, creatorFeeBps, ...(amount !== undefined ? { amount: amount === "all" ? "all" : amount.toFixed(2) } : {}) };
    track("order_started", { kind, basket_id: basketId, ticker: ticker ?? null });
    const placed = (await api<{ order: OrderDto }>("/orders", { method: "POST", body, idempotencyKey })).order;
    onProgress?.(placed);
    const order = await waitForOrder(placed, onProgress, current => sign(current, body));
    track(`order_${order.status === "created" ? "submitted" : order.status}`, { kind, basket_id: basketId, ticker: ticker ?? null });
    for (const key of ORDER_QUERIES) client.invalidateQueries({ queryKey: [key] });
    return order;
  };
}

// A weekly or monthly buy of this basket, run by the backend's scheduler.
export function useStartRecurring() {
  const client = useQueryClient();
  return async ({ basketId, amount, cadence }: { basketId: string; amount: number; cadence: "weekly" | "monthly" }) => {
    await api("/recurring", { method: "POST", body: { basketId, amount: amount.toFixed(2), cadence } });
    track("recurring_started", { basket_id: basketId, cadence });
    client.invalidateQueries({ queryKey: ["recurring"] });
  };
}

// Shows the change at once in the cached list; if the backend refuses, the list is fetched again so it shows what's true.
export function useSetRecurringPaused() {
  const client = useQueryClient();
  return async (id: string, paused: boolean) => {
    client.setQueryData<{ id: string; paused?: boolean }[]>(["recurring"], (list) => list?.map((plan) => (plan.id === id ? { ...plan, paused } : plan)));
    try {
      await api(`/recurring/${encodeURIComponent(id)}`, { method: "PATCH", body: { status: paused ? "paused" : "active" } });
    } finally {
      await client.invalidateQueries({ queryKey: ["recurring"] });
    }
  };
}

// Rebalance every basket you hold back to its target weights; each runs as its own order in the background.
// Every basket is tried; if some fail, trying again reuses the keys, so the ones already queued aren't queued twice.
export function useRebalanceAll() {
  const place = usePlaceOrder();
  const [keys] = useState(intentKeys);
  // Resolves to how many baskets actually traded; one already on target is skipped, not a failure.
  return async (basketIds: string[]) => {
    const results = await Promise.allSettled(basketIds.map((basketId) => place({ kind: "rebalance", basketId }, keys.for(`rebalance:${basketId}`))));
    const failed = results.find((r) => r.status === "rejected" && errorCode(r.reason) !== "on_target");
    if (failed?.status === "rejected") throw failed.reason;
    keys.settled();
    return results.filter((r) => r.status === "fulfilled").length;
  };
}
