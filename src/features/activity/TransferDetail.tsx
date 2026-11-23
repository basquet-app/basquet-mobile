import { View } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { toMoney } from "@/api/mappers";
import { dateTime } from "@/lib/activity-groups";
import { txUrl } from "@/lib/explorer";
import type { PastWithdrawal } from "@/services/withdrawals";
import type { ActivityItem } from "@/types/portfolio";
import { CopyValue } from "./CopyValue";
import { DetailHero } from "./DetailHero";
import type { StatusTone } from "./StatusPill";

const WITHDRAWAL_STATUS: Record<PastWithdrawal["status"], [StatusTone, string]> = { created: ["pending", "Sending"], sent: ["done", "Sent"], failed: ["failed", "Failed"] };

export function Explorer({ hash }: { hash?: string | null }) {
  if (!hash) return null;
  return (
    <Button variant="tertiary" icon="external" onPress={() => void WebBrowser.openBrowserAsync(txUrl(hash))}>
      View on Basescan
    </Button>
  );
}

// USDC sent out to an address: where to, when, and the transaction that carried it.
export function WithdrawalDetail({ withdrawal: w }: { withdrawal: PastWithdrawal }) {
  const [tone, status] = WITHDRAWAL_STATUS[w.status];
  const rows: DetailRow[] = [
    { label: "To", value: <CopyValue value={w.to} what="Address" /> },
    { label: "Network", value: "Base" },
    { label: w.status === "sent" ? "Sent" : "Requested", value: dateTime(w.createdAt) },
    ...(w.status === "failed" ? [{ label: "Reason", value: w.failureReason ?? "Unknown" }] : []),
    { label: "Network fee", value: "$0.00" },
    { label: "They receive", value: `${w.amount} USDC` },
    ...(w.txHash ? [{ label: "Transaction", value: <CopyValue value={w.txHash} what="Transaction" /> }] : []),
  ];
  return (
    <View className="gap-5.5">
      <DetailHero icon="withdraw" line="Withdrew USDC" amount={toMoney(w.amount)} tone={tone} status={status} />
      <DetailRows rows={rows} />
      <Text className="px-2 text-center text-caption text-ink-3">Transfers on Base can’t be reversed. Check the address with the wallet or exchange that owns it.</Text>
      <Explorer hash={w.txHash} />
    </View>
  );
}

// USDC that came in, by card or from a wallet; drawn from the Activity row, which has everything a deposit records.
export function DepositDetail({ item }: { item: ActivityItem }) {
  const rows: DetailRow[] = [
    ...(item.source ? [{ label: "From", value: item.source === "card" ? "Card" : "Wallet" }] : []),
    { label: "Network", value: "Base" },
    { label: "Received", value: dateTime(item.createdAt) },
    { label: "Amount", value: `${(item.amount ?? 0).toFixed(2)} USDC` },
    ...(item.txHash ? [{ label: "Transaction", value: <CopyValue value={item.txHash} what="Transaction" /> }] : []),
  ];
  return (
    <View className="gap-5.5">
      <DetailHero icon="deposit" line="Deposited USDC" amount={item.amount ?? 0} tone="done" status="Received" />
      <DetailRows rows={rows} />
      <Explorer hash={item.txHash} />
    </View>
  );
}
