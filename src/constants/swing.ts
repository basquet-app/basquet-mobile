import type { Basket, TagTone } from "@/types/basket";

// How bumpy the ride is, coloured calm to wild.
export const SWING_TONE: Record<NonNullable<Basket["swing"]>, TagTone> = { Low: "up", Medium: "neutral", High: "down" };
