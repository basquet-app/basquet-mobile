import { decodeFunctionData, encodeFunctionData, formatUnits, isAddress, isAddressEqual, parseAbi, type Address, type Hex } from "viem";

import type { StockTokens } from "./stock-tokens";

const USDC: Address = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
// Aero's two Slipstream routers on Base (Aerodrome and Dromos), the only contracts a trade swaps through.
const ROUTERS: Address[] = ["0x698Cb2b6dd822994581fEa6eA4Fc755d1363A92F", "0x9Ee35Bf1bd69a03c6F0393582030fCe8Bb93D418"];
const abi = parseAbi([
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "struct P { address tokenIn; address tokenOut; int24 tickSpacing; address recipient; uint256 deadline; uint256 amountIn; uint256 amountOutMinimum; uint160 sqrtPriceLimitX96; }",
  "function exactInputSingle(P params) payable returns (uint256)",
]);

type Call = { to: string; data: string; value?: string };
type Body = { method?: unknown; caip2?: unknown; sponsor?: unknown; params?: { calls?: unknown } };

const isRouter = (address: string) => ROUTERS.some((r) => isAddressEqual(r, address as Address));

export type TradeIntent = { kind: string; basketId: string; amount?: string; creatorFeeBps?: number; ticker?: string };

function describeAmount(amount: bigint, token: string, tokens?: StockTokens) {
  const stock = tokens?.[token.toLowerCase()];
  if (stock) return formatUnits(amount, stock.decimals) + " " + stock.ticker + "c (" + token + ")";
  return token.toLowerCase() === USDC.toLowerCase() ? formatUnits(amount, 6) + " USDC" : amount + " base units of " + token;
}

// Only the schema-zero builder attribution emitted by Basquet may follow the calldata.
function attribution(value: unknown) {
  if (value === undefined) return true;
  if (typeof value !== "string") return false;
  const match = /^0x((?:[0-9a-f]{2}){1,255})([0-9a-f]{2})00(?:8021){8}$/i.exec(value);
  return !!match && match[1].length === 2 * parseInt(match[2], 16);
}

export function reviewTrade(body: Body & { experimental_data_suffix?: unknown }, wallet: string, feeMicros: bigint | null, tokens: StockTokens, side?: string, intent?: TradeIntent): string | null {
  const calls = body.params?.calls;
  if (body.method !== "wallet_sendCalls" || body.caip2 !== "eip155:8453" || body.sponsor !== true || !Array.isArray(calls) || !calls.length) return null;
  if (Object.keys(body).some(k => !["method", "caip2", "sponsor", "params", "experimental_data_suffix"].includes(k)) ||
      Object.keys(body.params ?? {}).length !== 1 || !attribution(body.experimental_data_suffix)) return null;
  const approvals = new Map<string, bigint>();
  const lines: string[] = [];
  let swaps = 0;
  let fee = BigInt(0);
  let paidUsdc = BigInt(0);
  try {
    for (const call of calls as Call[]) {
      if (!isAddress(call.to) || Object.keys(call).some(k => !["to", "data", "value"].includes(k)) ||
          (call.value !== undefined && BigInt(call.value) !== BigInt(0))) return null;
      const decoded = decodeFunctionData({ abi, data: call.data as Hex });
      if (encodeFunctionData({ abi, ...decoded }).toLowerCase() !== call.data.toLowerCase()) return null;
      if (decoded.functionName === "approve") {
        const [spender, amount] = decoded.args;
        const key = call.to.toLowerCase() + spender.toLowerCase();
        if (swaps || fee || !isRouter(spender) || approvals.has(key) || amount <= BigInt(0)) return null;
        approvals.set(key, amount);
      } else if (decoded.functionName === "exactInputSingle") {
        const [swap] = decoded.args;
        const buying = isAddressEqual(swap.tokenIn, USDC);
        const asset = buying ? swap.tokenOut : swap.tokenIn;
        const stock = tokens?.[asset.toLowerCase()];
        if (!stock || (intent?.ticker && stock.ticker !== intent.ticker)) return null;
        const now = BigInt(Math.floor(Date.now() / 1000));
        if (fee || !isRouter(call.to) || !isAddressEqual(swap.recipient, wallet as Address) || buying === isAddressEqual(swap.tokenOut, USDC) ||
            (side && buying !== (side === "buy")) || swap.amountIn <= BigInt(0) || swap.amountOutMinimum <= BigInt(0) ||
            swap.sqrtPriceLimitX96 !== BigInt(0) || swap.deadline <= now || swap.deadline > now + BigInt(901)) return null;
        const key = swap.tokenIn.toLowerCase() + call.to.toLowerCase();
        const available = approvals.get(key);
        if (available === undefined || available < swap.amountIn) return null;
        approvals.set(key, available - swap.amountIn);
        if (buying) paidUsdc += swap.amountIn;
        swaps++;
        lines.push("Spend " + describeAmount(swap.amountIn, swap.tokenIn, tokens) + "\nReceive at least " + describeAmount(swap.amountOutMinimum, swap.tokenOut, tokens));
      } else {
        const [to, amount] = decoded.args;
        if (!swaps || fee || amount <= BigInt(0) || amount !== feeMicros || !paidUsdc || !isAddressEqual(call.to, USDC)) return null;
        fee = amount;
        lines.push("Creator fee: " + describeAmount(fee, USDC) + " to " + to);
      }
    }
    if (!swaps || [...approvals.values()].some(balance => balance !== BigInt(0))) return null;
    const total = paidUsdc + fee;
    if (intent && side === "buy") {
      if (intent.kind === "buy" && intent.amount && intent.amount !== "all" && total > toMicros(intent.amount)) return null;
      if (fee * BigInt(10000) > total * BigInt(intent.creatorFeeBps ?? 0)) return null;
    }
    return [...lines, ...(paidUsdc ? ["Total: " + describeAmount(total, USDC)] : []), "Receive in your wallet: " + wallet].join("\n\n");
  } catch {
    return null;
  }
}

// Keep each individual confirmation readable in native dialogs, even for a large basket.
export function reviewPages(summary: string): string[] {
  const pages: string[] = [];
  for (const section of summary.split("\n\n")) {
    const last = pages.length - 1;
    if (last >= 0 && pages[last].length + section.length < 450) pages[last] += "\n\n" + section;
    else pages.push(section);
  }
  return pages.map((page, i) => pages.length > 1 ? `Part ${i + 1} of ${pages.length}\n\n${page}` : page);
}

export function validExpiry(expiry: string) {
  const remaining = Number(expiry) - Date.now();
  return Number.isSafeInteger(Number(expiry)) && remaining > 0 && remaining <= 11 * 60_000;
}

// "0.25" → 250000n, from the order's USDC strings (at most six decimals).
export function toMicros(amount: string): bigint {
  const [whole = "0", fraction = ""] = amount.split(".");
  return BigInt(whole) * 1_000_000n + BigInt(fraction.padEnd(6, "0").slice(0, 6));
}
