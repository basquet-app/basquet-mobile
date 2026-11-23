import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { api } from "@/api/client";
import type { OrderDto } from "@/api/types";
import { isPending } from "@/services/orders";
import { useActivity } from "@/services/activity";
import type { PastWithdrawal } from "@/services/withdrawals";

const POLL_MS = 1500;
// About a minute of watching; after that the screen stays as it was and a pull back to Activity shows the result.
const MAX_POLLS = 40;

const poll = (pending: boolean, count: number) => (pending && count < MAX_POLLS ? POLL_MS : false);

// What an Activity id points at: "order:<uuid>", "withdrawal:<uuid>", "deposit:<ledger id>" or "fee:<order uuid>" (a maker's earning).
export function parseActivityId(raw: string) {
  const id = decodeURIComponent(raw);
  const [type, ...rest] = id.split(":");
  return { id, type, ref: rest.join(":") };
}

// The row from the Activity list (title, icon) plus the full record from the server, refreshed while it's still settling.
export function useActivityDetail(raw: string) {
  const { id, type, ref } = parseActivityId(raw);
  const client = useQueryClient();
  const { items, loading: listLoading } = useActivity();
  const item = items.find((i) => i.id === id);

  const order = useQuery({
    queryKey: ["order", ref],
    enabled: type === "order",
    queryFn: async () => (await api<{ order: OrderDto }>(`/orders/${encodeURIComponent(ref)}`)).order,
    refetchInterval: (q) => poll(!!q.state.data && isPending(q.state.data), q.state.dataUpdateCount),
  });
  const withdrawal = useQuery({
    queryKey: ["withdrawal", ref],
    enabled: type === "withdrawal",
    queryFn: async () => (await api<{ withdrawal: PastWithdrawal }>(`/withdrawals/${encodeURIComponent(ref)}`)).withdrawal,
    refetchInterval: (q) => poll(q.state.data?.status === "created", q.state.dataUpdateCount),
  });

  // Once it settles, the list behind this screen should say so too.
  const settled = (order.data && !isPending(order.data)) || (withdrawal.data && withdrawal.data.status !== "created");
  useEffect(() => {
    if (settled && item?.pending) void client.invalidateQueries({ queryKey: ["activity"] });
  }, [settled, item?.pending, client]);

  const query = type === "order" ? order : type === "withdrawal" ? withdrawal : null;
  return {
    type,
    item,
    order: order.data,
    withdrawal: withdrawal.data,
    loading: query ? query.isPending : listLoading,
    missing: query ? query.isError && (query.error as { status?: number })?.status === 404 : !listLoading && !item,
    failed: !!query?.isError,
    retry: () => void query?.refetch(),
  };
}
