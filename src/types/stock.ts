export type StockColor = 1 | 2 | 3 | 4 | 5 | 6 | "other";

export type AllocationItem = {
  label: string;
  weight: number;
  color?: StockColor;
};

export type Stock = {
  ticker: string;
  name: string;
  color: StockColor;
  price: number;
  change: number;
  // False when it can't be bought on Base right now; the backend still lists it because a basket holds it.
  tradable?: boolean;
};

export type Holding = Stock & {
  shares: number;
};
