import type { Basket } from "@/types/basket";
import { atHandle } from "./identity";

// Curated baskets are Basquet's own, tagged "Curated" by the backend.
export const isCurated = (b: Basket) => Boolean(b.tags?.some((t) => t.label === "Curated"));

// Who made a basket, as rows and cards show it; nothing for Basquet's own, where the maker is obvious.
export const makerHandle = (b: Basket) => (isCurated(b) ? null : atHandle(b.curator.handle));
