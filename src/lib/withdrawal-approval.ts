import { api } from "@/api/client";
import { PRIVY_APP_ID } from "@/constants/env";

export type WithdrawalTerms = {
  appId: string;
  account: string;
  to: string;
  amount: string;
  mode: "exact" | "all";
  key: string;
  expiresAt: number;
};

export function withdrawalMessage(t: WithdrawalTerms) {
  return [
    "Authorize a Basquet withdrawal",
    "Send " + t.amount + " USDC on Base (chain 8453)",
    "Destination: " + t.to.toLowerCase(),
    "Amount selection: " + t.mode,
    "Account: " + t.account,
    "Application: " + t.appId,
    "Request: " + t.key,
    "Expires: " + new Date(t.expiresAt).toISOString(),
  ].join("\n");
}

export type SignWithdrawal = (message: string, address: string) => Promise<{ signature: string }>;

export async function approveWithdrawal(to: string, amount: string, key: string, sign: SignWithdrawal) {
  const { user } = await api<{ user: { id: string; cash: string; walletAddress: string | null } }>("/me");
  if (!user.walletAddress) throw new Error("Connect your Basquet wallet to withdraw.");
  const expiresAt = Date.now() + 4 * 60_000;
  const message = withdrawalMessage({ appId: PRIVY_APP_ID, account: user.id, to, amount: amount === "all" ? user.cash : amount,
    mode: amount === "all" ? "all" : "exact", key, expiresAt });
  const { signature } = await sign(message, user.walletAddress);
  return { expiresAt, signature };
}
