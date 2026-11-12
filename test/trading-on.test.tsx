import { renderHook } from "@testing-library/react-native";
import { useMe } from "@/services/session";

jest.mock("@/services/session", () => ({ useMe: jest.fn() }));
const mockMe = useMe as jest.Mock;

function load(signer: string) {
  let hook!: typeof import("@/services/trading-on").useTradingOff;
  jest.isolateModules(() => {
    process.env.EXPO_PUBLIC_PRIVY_SIGNER_ID = signer;
    hook = require("@/services/trading-on").useTradingOff;
  });
  return hook;
}

describe("turn on trading", () => {
  it("asks only when a signer is configured and the wallet hasn't approved it", async () => {
    mockMe.mockReturnValue({ walletDelegated: false, walletAddress: "0xabc" });
    expect((await renderHook(load("quorum-1"))).result.current).toBe(true);
    expect((await renderHook(load(""))).result.current).toBe(false);
    mockMe.mockReturnValue({ walletDelegated: true, walletAddress: "0xabc" });
    expect((await renderHook(load("quorum-1"))).result.current).toBe(false);
  });
});
