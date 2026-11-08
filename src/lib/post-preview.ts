import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";
import type { SubjectPreview } from "@/types/social";

// Logos, return and link shown under a post about a basket.
export function basketPreview(basket: Basket): SubjectPreview {
  return {
    href: `/basket/${basket.id}`,
    caption: `${basket.allocation.length} stocks · by ${atHandle(basket.curator.handle)}`,
    returnPct: basket.returnPct,
    period: basket.period,
    items: basket.allocation.slice(0, 3),
  };
}
