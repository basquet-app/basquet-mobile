export type StockToken = { ticker: string; decimals: number };
export type StockTokens = Record<string, StockToken>;

// Resolve contract identities from Coinbase independently of the order server.
export async function readStockTokens(): Promise<StockTokens> {
  const tokens: StockTokens = {};
  let cursor = "";
  const seen = new Set<string>();
  do {
    if (seen.has(cursor)) throw new Error("Invalid token catalog cursor");
    seen.add(cursor);
    const url = "https://api.coinbase.com/v1/tokenized-stocks?page_size=500" + (cursor ? "&page_token=" + encodeURIComponent(cursor) : "");
    const res = await fetch(url, { credentials: "omit", signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error("Could not verify the trade assets");
    const page = await res.json();
    for (const token of page.tokens) {
      const match = /^([A-Z][A-Z0-9.]{0,10})c$/.exec(token.symbol);
      if (match && /^0x[0-9a-f]{40}$/i.test(token.contract_address) && Number.isInteger(token.decimals) && token.decimals >= 0 && token.decimals <= 36) {
        tokens[token.contract_address.toLowerCase()] = { ticker: match[1], decimals: token.decimals };
      }
    }
    cursor = page.next_page_token || "";
  } while (cursor);
  return tokens;
}
