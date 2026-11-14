import { View } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";

// ProfileCard while loading: the ringed photo with Follow beside it, name and handle, then the counts line.
export function ProfileCardSkeleton({ follow = true }: { follow?: boolean }) {
  return (
    <View className="gap-4 px-4">
      <View className="flex-row items-end justify-between">
        <Skeleton className="size-18 rounded-full" />
        {follow ? <Skeleton className="h-12 w-28 rounded-full" /> : null}
      </View>
      <View className="gap-1">
        <Skeleton line="page" className="w-48" />
        <Skeleton line="control" className="w-24" />
      </View>
      <Skeleton line="control" className="w-60" />
    </View>
  );
}
