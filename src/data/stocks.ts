import type { Stock, StockColor } from "@/types/stock";

export const STOCKS: Record<string, Omit<Stock, "color">> = {
  NVDA: { ticker: "NVDA", name: "NVIDIA", price: 182.4, change: 2.31 },
  TSM: { ticker: "TSM", name: "Taiwan Semiconductor", price: 214.07, change: -0.84 },
  AVGO: { ticker: "AVGO", name: "Broadcom", price: 341.9, change: 1.12 },
  AMD: { ticker: "AMD", name: "AMD", price: 168.2, change: 0.48 },
  ASML: { ticker: "ASML", name: "ASML", price: 978.55, change: -0.31 },
  INTC: { ticker: "INTC", name: "Intel", price: 24.18, change: 1.9 },
  MSFT: { ticker: "MSFT", name: "Microsoft", price: 498.35, change: 0.62 },
  AMZN: { ticker: "AMZN", name: "Amazon", price: 221.5, change: 0.94 },
  AAPL: { ticker: "AAPL", name: "Apple", price: 236.1, change: -0.22 },
  SBUX: { ticker: "SBUX", name: "Starbucks", price: 96.4, change: 0.31 },
  VRT: { ticker: "VRT", name: "Vertiv", price: 131.2, change: 3.1 },
  ANET: { ticker: "ANET", name: "Arista Networks", price: 104.7, change: 1.4 },
  CEG: { ticker: "CEG", name: "Constellation Energy", price: 312.9, change: -1.1 },
  SMCI: { ticker: "SMCI", name: "Super Micro Computer", price: 41.6, change: -2.4 },
  ORCL: { ticker: "ORCL", name: "Oracle", price: 212.3, change: 0.9 },
  MU: { ticker: "MU", name: "Micron", price: 118.4, change: 1.6 },
  FSLR: { ticker: "FSLR", name: "First Solar", price: 214.5, change: 2.8 },
  GOOGL: { ticker: "GOOGL", name: "Alphabet", price: 189.3, change: 0.74 },
  META: { ticker: "META", name: "Meta", price: 712.6, change: 1.21 },
  TSLA: { ticker: "TSLA", name: "Tesla", price: 338.9, change: -1.65 },
  NFLX: { ticker: "NFLX", name: "Netflix", price: 1184.2, change: 0.58 },
  DIS: { ticker: "DIS", name: "Disney", price: 112.4, change: -0.36 },
  SPOT: { ticker: "SPOT", name: "Spotify", price: 664.1, change: 2.04 },
  NEE: { ticker: "NEE", name: "NextEra Energy", price: 74.8, change: 0.42 },
  ENPH: { ticker: "ENPH", name: "Enphase Energy", price: 36.2, change: -2.1 },
  V: { ticker: "V", name: "Visa", price: 348.7, change: 0.33 },
  MA: { ticker: "MA", name: "Mastercard", price: 571.9, change: 0.41 },
  COIN: { ticker: "COIN", name: "Coinbase", price: 318.5, change: 3.6 },
  PYPL: { ticker: "PYPL", name: "PayPal", price: 69.8, change: -0.72 },
  HOOD: { ticker: "HOOD", name: "Robinhood", price: 112.9, change: 4.2 },
};

export const SEARCH_TAGS = ["AI", "Chips", "Cloud", "Energy", "Payments"];

// Stocks the builder suggests: only ones with a token and real liquidity on Base, so a built basket can be bought.
export const CHIP_RESULTS: [string, StockColor][] = [["MU", 2], ["AAPL", 3], ["AMZN", 4], ["META", 5], ["TSLA", 6]];
