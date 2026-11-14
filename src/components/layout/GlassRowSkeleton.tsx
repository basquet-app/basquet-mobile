import { View } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";

// GlassRow while loading: the round chip, title over detail, and a short figure at the end.
export function GlassRowSkeleton() {
  return (
    <View className="min-h-15 flex-row items-center gap-3 px-4 py-2.5">
      <Skeleton className="size-10 rounded-full" />
      <View className="min-w-0 flex-1">
        <Skeleton line="lead" className="w-40" />
        <Skeleton line="small" className="w-28" />
      </View>
      <Skeleton line="control" className="w-14" />
    </View>
  );
}
