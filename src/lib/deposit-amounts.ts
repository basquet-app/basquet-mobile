const PICKS = [25, 100, 250, 500];
const PREFERRED = 100;

// Quick picks the card checkout will take: the usual ones under the cap, or just the cap when it's below them all.
export function depositPicks(maxUsd: number | null) {
  if (maxUsd === null) return PICKS;
  const fitting = PICKS.filter((n) => n <= maxUsd);
  return fitting.length ? fitting : [maxUsd];
}

export const startingAmount = (maxUsd: number | null) => String(maxUsd === null ? PREFERRED : Math.min(PREFERRED, maxUsd));
