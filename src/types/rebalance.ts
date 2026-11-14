export type WeightPair = { ticker: string; actualBps: number; targetBps: number };
export type VersionWeight = { ticker: string; weightBps: number };

// A basket you hold, as the basket page and the rebalance sheet show it.
export type HeldPosition = {
  value: string;
  /** Share of the basket's value in the wrong stocks, in basis points; null when a price is missing. */
  driftBps: number | null;
  weights: WeightPair[];
  targetVersion: number;
  latestVersion: number;
  /** The maker changed the weights since you last bought or rebalanced. */
  update: { weights: VersionWeight[]; previous: VersionWeight[]; note: string | null; createdAt: string } | null;
};
