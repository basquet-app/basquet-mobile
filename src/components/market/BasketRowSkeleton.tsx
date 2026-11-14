import { View } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";
import { SpheresSkeleton } from "./SpheresSkeleton";

// BasketRow (and the search row built like it) while loading: logos, name over detail, return on the right.
export function BasketRowSkeleton() {
  return (
    <View className="flex-row items-center gap-3 px-4 py-3">
      <SpheresSkeleton size={28} />
      <View className="min-w-0 flex-1 gap-0.5">
        <Skeleton line="body" className="w-36" />
        <Skeleton line="small" className="w-24" />
      </View>
      <View className="min-w-18 items-end">
        <Skeleton line="small" className="w-12" />
      </View>
    </View>
  );
}
