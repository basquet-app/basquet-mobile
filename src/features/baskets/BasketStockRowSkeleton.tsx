import { View } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";

// BasketStockRow while loading: logo, name over ticker and weight, price over today's move.
export function BasketStockRowSkeleton() {
  return (
    <View className="flex-row items-center gap-3 py-3.5">
      <Skeleton className="size-10 rounded-full" />
      <View className="min-w-0 flex-1">
        <Skeleton line="body" className="w-28" />
        <Skeleton line="small" className="w-16" />
      </View>
      <View className="items-end">
        <Skeleton line="body" className="w-18" />
        <Skeleton line="small" className="w-14" />
      </View>
    </View>
  );
}
