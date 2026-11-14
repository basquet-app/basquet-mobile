import { View } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";

// LineChart while its points load: the plot area at the same height, and the date row under it when the chart has one.
export function LineChartSkeleton({ className = "h-42.5", labels = true }: { className?: string; labels?: boolean }) {
  return (
    <View className="gap-2">
      <View className={cn("w-full px-4", className)}>
        <Skeleton className="flex-1 rounded-md" />
      </View>
      {labels ? (
        <View className="flex-row justify-between px-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} line="caption" className="w-10" />
          ))}
        </View>
      ) : null}
    </View>
  );
}
