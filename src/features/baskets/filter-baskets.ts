import type { Basket } from "@/types/basket";

export const BASKET_TABS = ["All", "Curated", "Trending", "Community", "Yours"] as const;
export type BasketTab = (typeof BASKET_TABS)[number];

export const BASKET_SORTS = { best: "Best 1Y", holders: "Most holders", name: "A to Z" } as const;
export type BasketSort = keyof typeof BASKET_SORTS;

export const isCurated = (b: Basket) => Boolean(b.tags?.some((t) => t.label === "Curated"));

export function filterBaskets(baskets: Basket[], tab: BasketTab, sort: BasketSort, myHandle: string) {
  const filtered = baskets.filter((b) => {
    if (tab === "Curated") return isCurated(b);
    if (tab === "Community") return !isCurated(b);
    if (tab === "Yours") return b.curator.handle === myHandle;
    return true;
  });
  // Trending ranks by popularity; every other tab follows the sort menu.
  if (tab !== "Trending" && sort === "name") return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  const key = tab === "Trending" || sort === "holders" ? "holders" : "returnPct";
  return [...filtered].sort((a, b) => b[key] - a[key]);
}
