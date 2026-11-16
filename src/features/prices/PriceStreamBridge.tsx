import { usePriceStream } from "@/services/price-stream";

// Live prices for everyone, signed in or not: mounted once at the root, renders nothing.
export function PriceStreamBridge() {
  usePriceStream();
  return null;
}
