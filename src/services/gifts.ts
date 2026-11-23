import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toMoney } from "@/api/mappers";
import type { GiftDto, OrderDto } from "@/api/types";
import { timeAgo } from "@/lib/time-ago";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import type { ReceivedGift, SentGift } from "@/types/gift";
import { useBaskets } from "./catalog";
import { ORDER_QUERIES, waitForOrder } from "./orders";
import { track } from "@/lib/observability/analytics";

// A gift sent as a link has no recipient until someone claims it.
const LINK: Person = { name: "Anyone with the link", handle: "" };
const DAY = 86_400_000;

const itemsOf = (baskets: Basket[], id: string) => baskets.find((b) => b.id === id)?.allocation.slice(0, 3);
const daysLeft = (iso: string) => Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / DAY));
const fetchGifts = (path: string) => async () => (await api<{ gifts: GiftDto[] }>(path)).gifts;

// True until both lists have answered once, so Gifts can tell "still loading" from "none yet".
export function useGiftsPending() {
  const sent = useQuery({ queryKey: ["gifts", "sent"], queryFn: fetchGifts("/gifts/sent") }).isPending;
  const received = useQuery({ queryKey: ["gifts", "received"], queryFn: fetchGifts("/gifts/received") }).isPending;
  return sent || received;
}

export function useSentGifts(): SentGift[] {
  const baskets = useBaskets();
  const gifts = useQuery({ queryKey: ["gifts", "sent"], queryFn: fetchGifts("/gifts/sent") }).data ?? [];
  return gifts
    .filter((g) => g.status === "pending" || g.status === "claimed")
    .map((g) => ({
      id: g.id,
      code: g.code,
      to: g.to ?? (g.toEmail ? { name: g.toEmail, handle: "" } : LINK),
      toEmail: g.toEmail ?? undefined,
      amount: toMoney(g.amount),
      basketName: g.basketName,
      status: g.status === "claimed" ? "claimed" : "pending",
      when: timeAgo(g.createdAt),
      expiresIn: g.status === "pending" ? `${daysLeft(g.expiresAt)} days` : undefined,
      items: itemsOf(baskets, g.basketId),
    }));
}

export function useReceivedGifts(): ReceivedGift[] {
  const baskets = useBaskets();
  const gifts = useQuery({ queryKey: ["gifts", "received"], queryFn: fetchGifts("/gifts/received") }).data ?? [];
  return gifts
    .filter((g) => g.status === "pending" || g.status === "claimed")
    .map((g) => ({
      id: g.id,
      code: g.code,
      from: g.from ?? LINK,
      amount: toMoney(g.amount),
      basketName: g.basketName,
      status: g.status === "pending" ? "ready" : "claimed",
      when: timeAgo(g.createdAt),
      message: g.message ?? undefined,
      items: itemsOf(baskets, g.basketId),
    }));
}

// Send a gift from your cash; to a handle, to an email (only that address can claim it), or as a link anyone can claim. Held in escrow until claimed or expired.
// The caller owns the key, so sending the same gift again after a dropped connection can't send it twice.
export function useSendGift() {
  const client = useQueryClient();
  return async (gift: { basketId: string; amount: number; toHandle?: string; toEmail?: string; message?: string }, idempotencyKey: string) => {
    const sent = await api<{ gift: GiftDto }>("/gifts", {
      method: "POST",
      idempotencyKey,
      body: { basketId: gift.basketId, amount: gift.amount.toFixed(2), toHandle: gift.toHandle || undefined, toEmail: gift.toEmail || undefined, message: gift.message || undefined },
    });
    track("gift_sent", { basket_id: gift.basketId, to_handle: !!gift.toHandle, to_email: !!gift.toEmail });
    client.invalidateQueries({ queryKey: ["gifts"] });
    client.invalidateQueries({ queryKey: ["portfolio"] });
    client.invalidateQueries({ queryKey: ["me"] });
    return sent.gift;
  };
}

// Claiming buys the basket with the gift's money; the order settles in the background.
export function useClaimGift() {
  const client = useQueryClient();
  return async (code: string) => {
    const { order: placed } = await api<{ order: OrderDto }>(`/gifts/${encodeURIComponent(code)}/claim`, { method: "POST" });
    track("gift_claimed");
    // The claim is a buy that fills a few seconds later; refresh only once it has, so Portfolio shows the basket.
    const order = await waitForOrder(placed);
    for (const key of ["gifts", ...ORDER_QUERIES]) client.invalidateQueries({ queryKey: [key] });
    return order;
  };
}

// Takes back a gift nobody has claimed: the money returns to your cash and the link stops working.
export function useCancelGift() {
  const client = useQueryClient();
  return async (id: string) => {
    await api<{ gift: GiftDto }>(`/gifts/${encodeURIComponent(id)}`, { method: "DELETE" });
    track("gift_cancelled");
    client.invalidateQueries({ queryKey: ["gifts"] });
    client.invalidateQueries({ queryKey: ["me"] });
    client.invalidateQueries({ queryKey: ["portfolio"] });
  };
}

// One gift by its code, as the link shows it: who sent it, what's in it, and whether it can still be claimed.
export function useGift(code: string) {
  return useQuery({ queryKey: ["gifts", "code", code], queryFn: async () => (await api<{ gift: GiftDto }>(`/gifts/${encodeURIComponent(code)}`)).gift, retry: false });
}
