import { View } from "react-native";
import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import { Text } from "@/components/ui/Text";
import { dateTime } from "@/lib/activity-groups";
import type { ActivityItem } from "@/types/portfolio";
import { CopyValue } from "./CopyValue";
import { DetailHero } from "./DetailHero";
import { Explorer } from "./TransferDetail";

// A creator fee you earned when someone bought your basket. Drawn from the Activity row; who bought stays private.
export function EarningDetail({ item }: { item: ActivityItem }) {
  const rows: DetailRow[] = [
    { label: "From", value: item.title.replace(/^Earned from /, "") },
    { label: "Network", value: "Base" },
    { label: "Received", value: dateTime(item.createdAt) },
    { label: "Amount", value: `${(item.amount ?? 0).toFixed(2)} USDC` },
    ...(item.txHash ? [{ label: "Transaction", value: <CopyValue value={item.txHash} what="Transaction" /> }] : []),
  ];
  return (
    <View className="gap-5.5">
      <DetailHero icon="sparkle" line="Creator fee" amount={item.amount ?? 0} tone="done" status="Received" />
      <DetailRows rows={rows} />
      <Text className="px-2 text-center text-caption text-ink-3">You earn this share each time someone else buys a basket you made. It’s in your cash balance.</Text>
      <Explorer hash={item.txHash} />
    </View>
  );
}
