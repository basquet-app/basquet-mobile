import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRowSkeleton } from "@/components/layout/GlassRowSkeleton";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { EarningDetail } from "@/features/activity/EarningDetail";
import { OrderDetail } from "@/features/activity/OrderDetail";
import { DepositDetail, WithdrawalDetail } from "@/features/activity/TransferDetail";
import { useActivityDetail } from "@/features/activity/useActivityDetail";
import { useBasket } from "@/services/catalog";

const TITLES: Record<string, string> = { order: "Order", withdrawal: "Withdrawal", deposit: "Deposit", fee: "Creator fee" };
const VERBS = { buy: "Bought", sell: "Sold", sell_stock: "Sold", rebalance: "Rebalanced" } as const;

// One line of Activity in full: an order's stocks and prices, or a transfer's address and transaction.
export default function ActivityDetailScreen() {
  const { id = "" } = useLocalSearchParams<{ id: string }>();
  const d = useActivityDetail(id);
  const basket = useBasket(d.order?.basketId ?? "");
  const fallbackLine = d.order ? `${VERBS[d.order.kind]} ${basket?.name ?? "basket"}` : "";

  const body = d.order ? (
    <OrderDetail order={d.order} item={d.item} fallbackLine={fallbackLine} />
  ) : d.withdrawal ? (
    <WithdrawalDetail withdrawal={d.withdrawal} />
  ) : d.type === "deposit" && d.item ? (
    <DepositDetail item={d.item} />
  ) : d.type === "fee" && d.item ? (
    <EarningDetail item={d.item} />
  ) : d.loading ? (
    <SkeletonGroup>
      <View className="items-center gap-3 pt-3">
        <Skeleton className="size-14 rounded-full" />
        <Skeleton className="h-12 w-40 rounded-md" />
      </View>
      <GlassList radius="lg" className="mt-6">
        {[0, 1, 2, 3].map((i) => (
          <GlassRowSkeleton key={i} />
        ))}
      </GlassList>
    </SkeletonGroup>
  ) : d.missing ? (
    <EmptyState size="page" icon="search" title="Couldn’t find this" line="It may have been removed, or it belongs to another account." />
  ) : (
    <EmptyState size="page" icon="alert" title="Couldn’t load this" line="Check your connection and try again. Your money is safe." action={{ label: "Try again", onPress: d.retry }} />
  );

  return (
    <Screen header={<AppBar left={<BackButton />} title={TITLES[d.type ?? ""] ?? "Activity"} />} bottom="none" className="px-4 pb-8">
      {body}
    </Screen>
  );
}
