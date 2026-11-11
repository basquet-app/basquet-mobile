import { AVATAR_PHOTOS, STOCK_LOGO_HOST } from "@/data/media";

export function avatarFor(name: string): string | undefined {
  return AVATAR_PHOTOS[name];
}

const TICKER = /^[A-Z][A-Z0-9.]{0,10}$/;

// Real tickers get a logo; labels like "Other" keep their colour dot. A stock Coinbase hasn't tokenized falls back in StockIcon.
export function logoFor(ticker: string): string | undefined {
  return TICKER.test(ticker) ? `${STOCK_LOGO_HOST}/${encodeURIComponent(`${ticker}c`)}` : undefined;
}
