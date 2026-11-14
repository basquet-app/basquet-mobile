import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Skeleton } from "@/components/ui/Skeleton";

// ProfileCard while loading: photo beside name and handle, the stats strip, and the Follow button.
export function ProfileCardSkeleton({ follow = true }: { follow?: boolean }) {
  return (
    <Glass className="mx-4 gap-4 p-5">
      <View className="flex-row items-center gap-4">
        <Skeleton className="size-19 rounded-full" />
        <View className="min-w-0 flex-1">
          <Skeleton line="title" className="w-36" />
          <Skeleton line="control" className="w-24" />
        </View>
      </View>
      <Skeleton className="h-15 rounded-sm" />
      {follow ? <Skeleton className="h-12 rounded-full" /> : null}
    </Glass>
  );
}
