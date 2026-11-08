import { AVATAR_PHOTOS, STOCK_LOGO_HOST } from "@/data/media";
import { STOCKS } from "@/data/stocks";

export function avatarFor(name: string): string | undefined {
  return AVATAR_PHOTOS[name];
}

export function logoFor(ticker: string): string | undefined {
  return ticker in STOCKS ? `${STOCK_LOGO_HOST}/${ticker}?format=svg` : undefined;
}
