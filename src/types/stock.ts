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
};

export type Holding = Stock & {
  shares: number;
};
