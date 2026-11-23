import { renderHook } from "@testing-library/react-native";
import canonicalize from "canonicalize";
import { encodeFunctionData, parseAbi } from "viem";
import { api } from "@/api/client";
import type { OrderDto } from "@/api/types";
import { useSignTrade } from "@/services/sign-trade";
import { waitForOrder } from "@/services/orders";

jest.mock("@/api/client", () => ({ api: jest.fn(), newIdempotencyKey: () => "key-1" }));
jest.mock("@/constants/env", () => ({ ...jest.requireActual("@/constants/env"), PRIVY_APP_ID: "app-1" }));
const mockSign = jest.fn(async (_input: { message: string }) => ({ signature: "c2lnbmVk" }));
jest.mock("@/lib/privy", () => ({
  usePrivy: () => ({ user: { linked_accounts: [{ type: "wallet", wallet_client_type: "privy", chain_type: "ethereum", id: "w1", address: "0xAD0aB2cFFD7FD5E325e7325CAc276BaF2B0156d5" }] } }),
  usePrivyClient: () => ({ embeddedWallet: { signWithUserSigner: mockSign } }),
}));
const mockApi = api as jest.MockedFunction<typeof api>;

const abi = parseAbi(["function approve(address spender, uint256 amount) returns (bool)"]);
const calls = [{ to: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", data: encodeFunctionData({ abi, functionName: "approve", args: ["0x698Cb2b6dd822994581fEa6eA4Fc755d1363A92F", 1n] }) }];
const toSign = { executionId: "o1:buy", url: "https://auth.privy.io/api/v1/wallets/w1/rpc", body: { method: "wallet_sendCalls", caip2: "eip155:8453", sponsor: true, params: { calls } }, expiry: "1795473559986", idempotencyKey: "o1:buy" };
const order = (patch: Partial<OrderDto>): OrderDto => ({ id: "o1", kind: "buy", basketId: "chip-kings", amount: "5", filled: null, status: "submitted", failureReason: null, txHash: null, createdAt: "", ...patch });

beforeEach(() => {
  mockSign.mockClear();
  mockApi.mockReset();
});

describe("signing a trade on the phone", () => {
  it("signs Privy's canonical request for this wallet and hands the signature back", async () => {
    const { result } = await renderHook(() => useSignTrade());
    await result.current(order({ toSign }));
    const signed = atob(mockSign.mock.calls[0]![0].message);
    const headers = { "privy-app-id": "app-1", "privy-idempotency-key": "o1:buy", "privy-request-expiry": "1795473559986" };
    expect(signed).toBe(canonicalize({ version: 1, url: toSign.url, method: "POST", headers, body: toSign.body }));
    expect(mockApi).toHaveBeenCalledWith("/orders/o1/signature", { method: "POST", body: { executionId: "o1:buy", signature: "c2lnbmVk" } });
  });

  it("refuses to sign for another wallet, or anything that isn't a trade", async () => {
    const { result } = await renderHook(() => useSignTrade());
    await expect(result.current(order({ toSign: { ...toSign, url: "https://auth.privy.io/api/v1/wallets/w2/rpc" } }))).rejects.toThrow("sign_wrong_wallet");
    const stranger = { ...toSign, body: { ...toSign.body, params: { calls: [{ to: "0x000000000000000000000000000000000000dEaD", data: "0x" }] } } };
    await expect(result.current(order({ toSign: stranger }))).rejects.toThrow("sign_not_a_trade");
    expect(mockSign).not.toHaveBeenCalled();
  });

  it("signs each waiting trade once while it waits for the order to finish", async () => {
    const sign = jest.fn(async () => {});
    mockApi
      .mockResolvedValueOnce({ order: order({ toSign }) })
      .mockResolvedValueOnce({ order: order({ toSign }) })
      .mockResolvedValueOnce({ order: order({ status: "filled" }) });
    jest.useFakeTimers();
    const done = waitForOrder(order({}), undefined, sign);
    await jest.runAllTimersAsync();
    expect((await done).status).toBe("filled");
    jest.useRealTimers();
    expect(sign).toHaveBeenCalledTimes(1);
  });
});
