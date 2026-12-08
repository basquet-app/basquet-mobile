import { useQuery, useQueryClient } from "@tanstack/react-query";
import { approveWithdrawal } from "@/lib/withdrawal-approval";
import { useSignMessage } from "@/lib/privy";
import { api } from "@/api/client";

export type Withdrawal = { id: string; to: string; amount: string; status: "created" | "sent" | "failed"; failureReason: string | null; txHash: string | null };

export type PastWithdrawal = Withdrawal & { createdAt: string };
const NONE: PastWithdrawal[] = [];

// Your latest withdrawals, newest first.
export function useWithdrawals(): PastWithdrawal[] {
  return useQuery({ queryKey: ["withdrawals"], queryFn: async () => (await api<{ withdrawals: PastWithdrawal[] }>("/withdrawals")).withdrawals }).data ?? NONE;
}

const POLL_MS = 1500;
// About a minute of waiting; after that the send carries on in the background and a notification says how it ended.
const MAX_POLLS = 40;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Asks for USDC to be sent to an address, then waits until it is sent or refused. The caller owns the key: trying the same
// withdrawal again after a dropped connection reuses it and can't send twice. A failed status check isn't a failed withdrawal.
export function useWithdraw() {
  const { signMessage } = useSignMessage();
  const client = useQueryClient();
  return async ({ to, amount }: { to: string; amount: number | "all" }, idempotencyKey: string): Promise<Withdrawal> => {
    const body = { to: to.trim(), amount: amount === "all" ? "all" : amount.toFixed(2) };
    const approval = await approveWithdrawal(body.to, body.amount, idempotencyKey, (message) => signMessage({ message }));
    let { withdrawal } = await api<{ withdrawal: Withdrawal }>("/withdrawals", { method: "POST", body: { ...body, approval }, idempotencyKey });
    for (let i = 0; i < MAX_POLLS && withdrawal.status === "created"; i++) {
      await wait(POLL_MS);
      withdrawal = (await api<{ withdrawal: Withdrawal }>(`/withdrawals/${encodeURIComponent(withdrawal.id)}`).catch(() => ({ withdrawal }))).withdrawal;
    }
    for (const key of ["portfolio", "me", "notifications", "withdrawals", "activity"]) client.invalidateQueries({ queryKey: [key] });
    return withdrawal;
  };
}
