import { View } from "react-native";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";

// WeightBars while the position loads: logo, ticker and weights line, then the bar.
export function WeightBarsSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <SkeletonGroup className="gap-3">
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} className="flex-row items-center gap-3">
          <Skeleton className="size-8 rounded-full" />
          <View className="min-w-0 flex-1 gap-1.5">
            <View className="flex-row items-center justify-between gap-2">
              <Skeleton line="small" className="w-12" />
              <Skeleton line="small" className="w-32" />
            </View>
            <Skeleton className="h-1.5 rounded-full" />
          </View>
        </View>
      ))}
    </SkeletonGroup>
  );
}
