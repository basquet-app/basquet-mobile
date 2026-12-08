import { encodeFunctionData, parseAbi, type Address } from "viem";
import { reviewPages, reviewTrade, toMicros } from "@/lib/trade-batch";

const USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" as Address;
const ROUTER = "0x698Cb2b6dd822994581fEa6eA4Fc755d1363A92F" as Address;
const NVDA = "0xb20000000000000000000078ee7ce2fe4908108c" as Address;
const ME = "0xAD0aB2cFFD7FD5E325e7325CAc276BaF2B0156d5";
const STRANGER = "0x000000000000000000000000000000000000dEaD" as Address;
const abi = parseAbi([
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "struct P { address tokenIn; address tokenOut; int24 tickSpacing; address recipient; uint256 deadline; uint256 amountIn; uint256 amountOutMinimum; uint160 sqrtPriceLimitX96; }",
  "function exactInputSingle(P params) payable returns (uint256)",
]);

const approve = (spender: Address) => ({ to: USDC, data: encodeFunctionData({ abi, functionName: "approve", args: [spender, 10_000_000n] }) });
const swap = (recipient: Address, router = ROUTER) => ({
  to: router,
  data: encodeFunctionData({ abi, functionName: "exactInputSingle", args: [{ tokenIn: USDC, tokenOut: NVDA, tickSpacing: 10, recipient, deadline: BigInt(Math.floor(Date.now() / 1000) + 600), amountIn: 10_000_000n, amountOutMinimum: 1n, sqrtPriceLimitX96: 0n }] }),
});
const transfer = (to: Address, amount: bigint, token = USDC) => ({ to: token, data: encodeFunctionData({ abi, functionName: "transfer", args: [to, amount] }) });
const body = (calls: object[], extra: object = {}) => ({ method: "wallet_sendCalls", caip2: "eip155:8453", sponsor: true, params: { calls }, ...extra });

const tokens = { [NVDA.toLowerCase()]: { ticker: "NVDA", decimals: 8 } };
const isTradeBatch = (batch: ReturnType<typeof body>, wallet: string, fee: bigint | null) => reviewTrade(batch, wallet, fee, tokens) !== null;

describe("what the phone agrees to sign", () => {
  it("signs a trade: approvals to Aero's routers, swaps paying out to this wallet, and the creator fee shown", () => {
    expect(isTradeBatch(body([approve(ROUTER), swap(ME as Address)]), ME, null)).toBe(true);
    expect(isTradeBatch(body([approve(ROUTER), swap(ME as Address), transfer(STRANGER, 250_000n)]), ME, 250_000n)).toBe(true);
  });

  it("checks approvals against actual spend, shows the fee payee and enforces the local budget", () => {
    const calls = [approve(ROUTER), swap(ME as Address)];
    expect(isTradeBatch(body([approve(ROUTER)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([...calls, swap(ME as Address)]), ME, null)).toBe(false);
    expect(isTradeBatch(body(calls, { params: { calls, extra: true } }), ME, null)).toBe(false);
    expect(reviewTrade(body(calls), ME, null, tokens, "buy", { kind: "buy", basketId: "a", amount: "9.00" })).toBeNull();
    const summary = reviewTrade(body([...calls, transfer(STRANGER, BigInt(250000))]), ME, BigInt(250000), tokens);
    expect(reviewTrade(body(calls), ME, null, {}, "buy")).toBeNull();
    expect(reviewTrade(body(calls), ME, null, tokens, "buy")).toContain("0.00000001 NVDAc");
    expect(reviewTrade(body(calls), ME, null, tokens, "buy", { ticker: "AAPL", kind: "buy", basketId: "a" })).toBeNull();
    expect(summary).toContain("Total: 10.25 USDC");
    expect(summary?.toLowerCase()).toContain(STRANGER.toLowerCase());
    expect(summary?.toLowerCase()).toContain(NVDA.toLowerCase());
    expect(summary).toContain("Receive at least 0.00000001 NVDAc");
  });

  it("refuses anything that could send money elsewhere", () => {
    expect(isTradeBatch(body([approve(STRANGER), swap(ME as Address)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([approve(ROUTER), swap(STRANGER)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([approve(ROUTER), swap(ME as Address, STRANGER)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, 250_000n)]), ME, null)).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, 250_001n)]), ME, 250_000n)).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, 250_000n), transfer(STRANGER, 250_000n)]), ME, 250_000n)).toBe(false);
    expect(isTradeBatch(body([transfer(STRANGER, 250_000n, NVDA)]), ME, 250_000n)).toBe(false);
    expect(isTradeBatch(body([{ ...swap(ME as Address), value: "0x1" }]), ME, null)).toBe(false);
    expect(isTradeBatch(body([{ to: USDC, data: "0xdeadbeef" }]), ME, null)).toBe(false);
  });

  it("refuses a request that isn't a sponsored batch on Base", () => {
    const calls = [approve(ROUTER), swap(ME as Address)];
    expect(isTradeBatch(body(calls, { sponsor: false }), ME, null)).toBe(false);
    expect(isTradeBatch(body(calls, { caip2: "eip155:1" }), ME, null)).toBe(false);
    expect(isTradeBatch(body(calls, { method: "eth_sendTransaction" }), ME, null)).toBe(false);
    expect(isTradeBatch(body([]), ME, null)).toBe(false);
  });

  it("keeps every term visible when a basket spans multiple confirmations", () => {
    const sections = Array.from({ length: 12 }, (_, i) => ("Swap " + i + " ").padEnd(140, "."));
    const pages = reviewPages(sections.join("\n\n"));
    expect(pages.length).toBeGreaterThan(1);
    expect(pages.every(page => page.length < 500)).toBe(true);
    for (const section of sections) expect(pages.join("\n")).toContain(section);
  });

  it("reads order amounts as USDC micros", () => {
    expect(toMicros("0.25")).toBe(250_000n);
    expect(toMicros("12")).toBe(12_000_000n);
    expect(toMicros("1.234567")).toBe(1_234_567n);
  });
});
