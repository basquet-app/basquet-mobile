// Metal palettes for the top three ranks; same values as the web.
export const PODIUM_TIERS = {
  1: { light: "#fbe7a1", mid: "#e2b33f", dark: "#a9791a", label: "1st place" },
  2: { light: "#f5f6f8", mid: "#c3c8d0", dark: "#878d97", label: "2nd place" },
  3: { light: "#f4c7a0", mid: "#c98250", dark: "#8a4f26", label: "3rd place" },
} as const;

export type PodiumRank = keyof typeof PODIUM_TIERS;

export function isPodiumRank(rank: number): rank is PodiumRank {
  return rank in PODIUM_TIERS;
}
