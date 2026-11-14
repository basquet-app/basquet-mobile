import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Skeleton } from "@/components/ui/Skeleton";

// PostCard while loading: photo with name and action line, a two-line note, the basket inset and the reactions row.
export function PostCardSkeleton() {
  return (
    <Glass className="gap-3.5 p-4">
      <View className="flex-row items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <View className="min-w-0 flex-1">
          <Skeleton line="body" className="w-32" />
          <Skeleton line="small" className="w-48" />
        </View>
      </View>
      <View>
        <Skeleton line="lead" className="w-full" />
        <Skeleton line="lead" className="w-3/5" />
      </View>
      <Skeleton className="h-15.5 rounded-md" />
      <View className="flex-row items-center gap-2">
        <Skeleton className="h-7 w-14 rounded-full" />
        <Skeleton className="h-8 w-10 rounded-full" />
      </View>
    </Glass>
  );
}
