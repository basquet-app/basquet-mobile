import { EXPOSURE, HOLDINGS, PORTFOLIO, PORTFOLIO_SERIES } from "@/data/portfolio";
import { getBasket, getBasketStocks } from "@/services/catalog";
import type { Basket } from "@/types/basket";
import type { PortfolioPosition } from "@/types/portfolio";
import type { Stock } from "@/types/stock";

export function getPortfolio() {
  return PORTFOLIO;
}

export function getPositions(): (PortfolioPosition & { basket: Basket })[] {
  return PORTFOLIO.positions.flatMap((p) => {
    const basket = getBasket(p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
}

export function heldValue(basketId: string) {
  return PORTFOLIO.positions.find((p) => p.basketId === basketId)?.value;
}

export function getExposure() {
  return EXPOSURE;
}

export function getPortfolioSeries() {
  return PORTFOLIO_SERIES;
}

export function getHoldings() {
  return HOLDINGS;
}

// The stocks inside your baskets that moved most today, biggest swing first.
export function todaysMovers(limit = 4) {
  const seen = new Map<string, Stock>();
  getPositions().forEach((p) => getBasketStocks(p.basket).forEach((s) => seen.set(s.ticker, s)));
  return [...seen.values()].sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, limit);
}
