import { useEffect } from "react";
import { AppState } from "react-native";
import { useQueryClient } from "@tanstack/react-query";
import { toStock } from "@/api/mappers";
import type { StockDto } from "@/api/types";
import { API_URL } from "@/constants/env";
import { openEventStream } from "@/lib/event-stream";
import type { Stock } from "@/types/stock";

let live = false;

// True while prices are arriving over the stream; the stocks query only polls when it isn't.
export const priceStreamLive = () => live;

export const toStockMap = (payload: { stocks: StockDto[] }): Record<string, Stock> => Object.fromEntries(payload.stocks.map((s) => [s.ticker, toStock(s)]));

// While the app is in front, keeps one live connection to /stream/prices and puts each price update straight into the stocks
// cache, so every screen showing a price updates without asking the server. Closed in the background; polling covers any gap.
export function usePriceStream() {
  const client = useQueryClient();
  useEffect(() => {
    let stop: (() => void) | null = null;
    const start = () => {
      stop ??= openEventStream(
        `${API_URL}/stream/prices`,
        (data) => {
          try {
            client.setQueryData(["stocks"], toStockMap(JSON.parse(data) as { stocks: StockDto[] }));
          } catch {
            // A malformed event is skipped; the next one replaces it.
          }
        },
        (state) => (live = state === "open"),
      );
    };
    const end = () => {
      stop?.();
      stop = null;
    };
    start();
    const subscription = AppState.addEventListener("change", (state) => (state === "active" ? start() : end()));
    return () => {
      subscription.remove();
      end();
    };
  }, [client]);
}
