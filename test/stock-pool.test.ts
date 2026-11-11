import { logoFor } from "@/services/media";
import { stockPool } from "@/services/builder";
import type { Stock } from "@/types/stock";

const stock = (ticker: string, tradable?: boolean): Stock => ({ ticker, name: ticker, color: 1, price: 1, change: 0, tradable });

describe("stock picker", () => {
  it("offers only stocks that can be bought on Base, keeping the ones already picked first", () => {
    const stocks = { NVDA: stock("NVDA"), MU: stock("MU", true), INTC: stock("INTC", false), AAPL: stock("AAPL", undefined) };
    expect(stockPool(stocks, ["MU"]).map((s) => s.ticker)).toEqual(["MU", "NVDA", "AAPL"]);
  });

  it("asks Coinbase for each stock token's logo by symbol", () => {
    expect(logoFor("NVDA")).toBe("https://api.coinbase.com/v1/tokenized-stocks/images/NVDAc");
    expect(logoFor("BRK.B")).toBe("https://api.coinbase.com/v1/tokenized-stocks/images/BRK.Bc");
    expect(logoFor("Other")).toBeUndefined();
  });
});
