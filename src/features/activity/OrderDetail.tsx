import { View } from "react-native";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import type { OrderDto } from "@/api/types";
import { toMoney } from "@/api/mappers";
import { dateTime } from "@/lib/activity-groups";
import { txUrl } from "@/lib/explorer";
import { formatUsd } from "@/lib/format";
import { isPending } from "@/services/orders";
import type { ActivityItem } from "@/types/portfolio";
import { CopyValue } from "./CopyValue";
import { DetailHero } from "./DetailHero";
import { OrderLegs } from "./OrderLegs";

const NO_FEE = "$0.00 · paid by Basquet";
const PRICE_NOTE = "Prices come from live market quotes when your order runs, so it can fill slightly above or below what you saw, within a set limit.";

// A buy, sell or rebalance: when it ran, what it cost, and every stock it traded.
export function OrderDetail({ order, item, fallbackLine }: { order: OrderDto; item?: ActivityItem; fallbackLine: string }) {
  const router = useRouter();
  const pending = isPending(order);
  const failed = order.status === "failed";
  const legs = order.legs ?? [];
  const sold = legs.filter((l) => l.side === "sell");
  const bought = legs.filter((l) => l.side !== "sell");
  const total = toMoney(order.filled ?? order.amount);
  const cash = order.kind === "buy" ? { label: "Paid from", value: "Cash" } : order.kind === "rebalance" ? null : { label: "Paid to", value: "Cash" };

  const rows: DetailRow[] = [
    { label: "Placed", value: dateTime(order.createdAt) },
    ...(order.status === "filled" && order.updatedAt ? [{ label: "Filled", value: dateTime(order.updatedAt) }] : []),
    ...(pending ? [{ label: "Price", value: "Set when the order fills" }] : []),
    ...(failed ? [{ label: "Reason", value: order.failureReason ?? "Unknown" }] : []),
    ...(cash ? [cash] : []),
    { label: "Network fee", value: NO_FEE },
    ...(order.fee ? [{ label: "Creator fee", value: `${formatUsd(toMoney(order.fee.amount))} · to @${order.fee.recipient.handle ?? "the maker"}` }] : []),
    { label: "Total", value: formatUsd(total) },
  ];

  return (
    <View className="gap-5.5">
      <DetailHero icon={item?.icon ?? "plus"} line={item?.title ?? fallbackLine} amount={total} tone={pending ? "pending" : failed ? "failed" : "done"} status={pending ? "Processing" : failed ? "Failed" : "Completed"} />
      <DetailRows rows={rows} />
      {order.kind === "rebalance" ? (
        <>
          {sold.length ? <OrderLegs title="Sold" legs={sold} /> : null}
          {bought.length ? <OrderLegs title="Bought" legs={bought} /> : null}
        </>
      ) : legs.length ? (
        <OrderLegs title={order.kind === "buy" ? "What you got" : "What you sold"} legs={legs} />
      ) : null}
      {pending ? <Text className="px-2 text-center text-caption text-ink-3">{PRICE_NOTE}</Text> : null}
      <DetailRows rows={[{ label: "Order ID", value: <CopyValue value={order.id} what="Order ID" /> }]} />
      <View className="gap-2.5">
        {order.kind === "buy" && !pending ? <Button onPress={() => router.push(`/buy/${order.basketId}`)}>Buy again</Button> : null}
        {order.txHash ? (
          <Button variant="tertiary" icon="external" onPress={() => void WebBrowser.openBrowserAsync(txUrl(order.txHash as string))}>
            View on Basescan
          </Button>
        ) : null}
      </View>
    </View>
  );
}
