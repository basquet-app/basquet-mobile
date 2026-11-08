import { RECEIVED_GIFTS, SENT_GIFTS } from "@/data/gifts";
import { getBasketByName } from "@/services/catalog";
import type { ReceivedGift, SentGift } from "@/types/gift";

// Attach the basket's top logos so gift rows can show what was sent.
function withItems<T extends { basketName: string }>(gift: T): T {
  const basket = getBasketByName(gift.basketName);
  return basket ? { ...gift, items: basket.allocation.slice(0, 3) } : gift;
}

export function listSentGifts(): SentGift[] {
  return SENT_GIFTS.map(withItems);
}

export function listReceivedGifts(): ReceivedGift[] {
  return RECEIVED_GIFTS.map(withItems);
}
