import type { Basket } from "@/types/basket";
import type { AllocationItem, StockColor } from "@/types/stock";
import { AMA, BASQUET, LEO, ME, ROHAN } from "./people";
import { priceWalk, trendWalk } from "./walk";

export function allocation(list: [string, number][]): AllocationItem[] {
  return list.map(([label, weight], i) => ({
    label,
    weight,
    color: (i < 6 ? i + 1 : "other") as StockColor,
  }));
}

const curated = [{ label: "Curated", tone: "accent" as const }];

export const BASKETS: Basket[] = [
  { id: "chip-kings", name: "Chip Kings", description: "The six companies that design, make and print the world’s chips.", curator: BASQUET, allocation: allocation([["NVDA", 30], ["TSM", 22], ["AVGO", 18], ["AMD", 15], ["ASML", 10], ["INTC", 5]]), returnPct: 38.2, period: "1Y", tags: curated, spark: priceWalk(40, 5, 0.004), holders: 2481, minAmount: 5, swing: "High" },
  { id: "coffee-and-code", name: "Coffee & Code", description: "What developers spend on: cloud, laptops and caffeine.", curator: ME, allocation: allocation([["MSFT", 30], ["AMZN", 25], ["AAPL", 25], ["SBUX", 20]]), returnPct: -4.12, period: "1Y", spark: priceWalk(40, 11, -0.002), holders: 312, minAmount: 5, swing: "Low" },
  { id: "streaming-wars", name: "Streaming Wars", description: "Who wins your evenings: shows, music and the boxes they play on.", curator: LEO, allocation: allocation([["NFLX", 40], ["DIS", 30], ["SPOT", 30]]), returnPct: -2.15, period: "1Y", spark: trendWalk(40, 23, -12), holders: 188, minAmount: 5, swing: "Medium" },
  { id: "big-tech-seven", name: "Big Tech Seven", description: "The seven companies that move the market most, in one basket.", curator: BASQUET, allocation: allocation([["AAPL", 16], ["MSFT", 16], ["NVDA", 16], ["GOOGL", 14], ["AMZN", 14], ["META", 12], ["TSLA", 12]]), returnPct: 24.6, period: "1Y", tags: curated, spark: priceWalk(40, 31, 0.003), holders: 5120, minAmount: 5, swing: "Medium" },
  { id: "green-grid", name: "Green Grid", description: "Solar, batteries and the utilities wiring them up.", curator: AMA, allocation: allocation([["TSLA", 30], ["NEE", 25], ["FSLR", 25], ["ENPH", 20]]), returnPct: 9.4, period: "1Y", spark: priceWalk(40, 41, 0.0015), holders: 402, minAmount: 5, swing: "Medium" },
  { id: "fintech-rails", name: "Fintech Rails", description: "The pipes your money moves through, from cards to crypto.", curator: BASQUET, allocation: allocation([["V", 25], ["MA", 25], ["COIN", 20], ["PYPL", 15], ["HOOD", 15]]), returnPct: 31.8, period: "1Y", tags: curated, spark: priceWalk(40, 53, 0.0035), holders: 1733, minAmount: 5, swing: "High" },
  { id: "ai-picks-and-shovels", name: "AI Picks & Shovels", description: "The chips, clouds and power behind every model.", curator: ROHAN, allocation: allocation([["NVDA", 30], ["MSFT", 25], ["VRT", 20], ["ANET", 15], ["CEG", 10]]), returnPct: 51.8, period: "1Y", tags: [{ label: "Basket of the week" }], spark: priceWalk(40, 61, 0.005), holders: 964, minAmount: 5, featured: true, swing: "High" },
];
