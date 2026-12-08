import { api } from "@/api/client";
import { approveWithdrawal } from "@/lib/withdrawal-approval";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
it("asks the wallet to sign the full available balance, account, destination and request key", async () => {
  jest.mocked(api).mockResolvedValue({ user: { id: "account-a", cash: "9.876543", walletAddress: "wallet-a" } });
  const sign = jest.fn(async (_message: string, _address: string) => ({ signature: "test-signature" }));
  const proof = await approveWithdrawal("0xABC", "all", "request-1", sign);
  const [message, address] = sign.mock.calls[0]!;
  expect(address).toBe("wallet-a");
  for (const detail of ["9.876543 USDC", "chain 8453", "Destination: 0xabc", "Account: account-a", "Request: request-1", new Date(proof.expiresAt).toISOString()]) {
    expect(message).toContain(detail);
  }
  expect(proof.signature).toBe("test-signature");
  sign.mockRejectedValueOnce(new Error("cancelled"));
  await expect(approveWithdrawal("0xABC", "2.00", "request-2", sign)).rejects.toThrow("cancelled");
});
