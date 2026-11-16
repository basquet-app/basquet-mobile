import { parseEvents } from "@/lib/event-stream";
import { toStockMap } from "@/services/price-stream";

describe("server-sent events", () => {
  it("cuts complete events out of the text so far and keeps the unfinished tail", () => {
    const { events, rest } = parseEvents('retry: 5000\n\ndata: {"a":1}\n\n: ping\n\ndata: {"b"');
    expect(events).toEqual(['{"a":1}']);
    expect(rest).toBe('data: {"b"');
    expect(parseEvents(`${rest}:2}\n\n`).events).toEqual(['{"b":2}']);
  });

  it("joins a multi-line data field", () => {
    expect(parseEvents("data: line one\ndata: line two\n\n").events).toEqual(["line one\nline two"]);
  });
});

describe("streamed prices", () => {
  it("become the same stock map the stocks query holds", () => {
    const map = toStockMap({ stocks: [{ ticker: "NVDA", name: "NVIDIA", price: "156.20", change: -2.7, tradable: true }] });
    expect(map.NVDA?.price).toBe(156.2);
    expect(map.NVDA?.change).toBe(-2.7);
  });
});
