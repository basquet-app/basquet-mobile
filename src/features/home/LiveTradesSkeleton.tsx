import { View } from "react-native";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { Skeleton } from "@/components/ui/Skeleton";

// One Live row while the feed loads: photo, who bought what over logos and return, then Copy.
export function LiveTradeSkeleton() {
  return (
    <View className="flex-row items-center gap-3 px-4 py-3">
      <Skeleton className="size-9 rounded-full" />
      <View className="min-w-0 flex-1 gap-0.5">
        <Skeleton line="control" className="w-44" />
        <View className="flex-row items-center gap-1.5">
          <SpheresSkeleton size={20} />
          <Skeleton line="small" className="w-20" />
        </View>
      </View>
      <Skeleton className="h-9 w-22 rounded-full" />
    </View>
  );
}
