import { View } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";

// GiftRow while loading: photo, headline over basket and when, amount, then the action column.
export function GiftRowSkeleton() {
  return (
    <View className="flex-row items-center gap-3 py-3.5">
      <Skeleton className="size-10 rounded-full" />
      <View className="min-w-0 flex-1">
        <Skeleton line="control" className="w-32" />
        <View className="mt-0.5 flex-row items-center gap-1.5">
          <SpheresSkeleton size={20} />
          <Skeleton line="small" className="w-20" />
        </View>
      </View>
      <View className="items-end">
        <Skeleton line="control" className="w-10" />
        <Skeleton line="small" className="w-16" />
      </View>
      <View className="min-w-22 items-end">
        <Skeleton line="small" className="w-14" />
      </View>
    </View>
  );
}
