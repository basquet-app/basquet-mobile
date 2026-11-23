import { api } from "@/api/client";
import type { MeDto } from "@/api/types";
import { basquetSigner } from "@/features/auth/enable-trading";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
jest.mock("@/constants/env", () => ({ PRIVY_SIGNER_ID: "signer-1", PRIVY_POLICY_ID: "policy-1" }));
jest.mock("@/lib/observability/analytics", () => ({ track: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const me = (walletDelegated: boolean) => ({ handle: "nia", walletAddress: "0xabc", walletDelegated }) as unknown as MeDto;

beforeEach(() => mockApi.mockReset());

describe("Basquet's key is never added without its policy", () => {
  it("builds the signer with exactly the policy, and refuses when either id is missing", () => {
    expect(basquetSigner("signer-1", "policy-1")).toEqual({ signerId: "signer-1", policyIds: ["policy-1"] });
    expect(() => basquetSigner("signer-1", "")).toThrow("trading_policy_missing");
    expect(() => basquetSigner("", "policy-1")).toThrow("trading_policy_missing");
  });
});
