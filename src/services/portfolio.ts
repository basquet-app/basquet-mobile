import { EXPOSURE, HOLDINGS, PORTFOLIO, PORTFOLIO_SERIES } from "@/data/portfolio";
import { getBasket } from "@/services/catalog";
import type { Basket } from "@/types/basket";
import type { PortfolioPosition } from "@/types/portfolio";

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
