import { decodeFunctionData, isAddressEqual, parseAbi, type Address, type Hex } from "viem";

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

function decode(call: Call) {
  try {
    return decodeFunctionData({ abi, data: call.data as Hex });
  } catch {
    return null;
  }
}

// The phone signs without showing anything, so it only signs a trade for this person: approvals to Aero's routers, swaps
// through them that pay out to this wallet, and at most one USDC transfer of exactly the creator fee on the order. Anything
// else (money sent elsewhere, another contract, ETH) is refused, whatever the server asked for.
export function isTradeBatch(body: Body, wallet: string, feeMicros: bigint | null): boolean {
  const calls = body.params?.calls;
  if (body.method !== "wallet_sendCalls" || body.caip2 !== "eip155:8453" || body.sponsor !== true) return false;
  if (!Array.isArray(calls) || calls.length === 0) return false;
  let feeSent = false;
  for (const call of calls as Call[]) {
    if (typeof call?.to !== "string" || typeof call.data !== "string" || (call.value && BigInt(call.value) !== 0n)) return false;
    const decoded = decode(call);
    if (decoded?.functionName === "approve") {
      if (!isRouter(decoded.args[0])) return false;
    } else if (decoded?.functionName === "exactInputSingle") {
      if (!isRouter(call.to) || !isAddressEqual(decoded.args[0].recipient, wallet as Address)) return false;
    } else if (decoded?.functionName === "transfer") {
      if (feeSent || feeMicros === null || !isAddressEqual(call.to as Address, USDC) || decoded.args[1] !== feeMicros) return false;
      feeSent = true;
    } else return false;
  }
  return true;
}

// "0.25" → 250000n, from the order's USDC strings (at most six decimals).
export function toMicros(amount: string): bigint {
  const [whole = "0", fraction = ""] = amount.split(".");
  return BigInt(whole) * 1_000_000n + BigInt(fraction.padEnd(6, "0").slice(0, 6));
}
