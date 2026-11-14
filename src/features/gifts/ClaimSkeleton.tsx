import { View } from "react-native";
import { SheetBody } from "@/components/dialogs/SheetBody";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";

// The claim screen while the gift loads, laid out like its StatusView: badge, title, line, then the stacked buttons.
export function ClaimSkeleton() {
  return (
    <View className="flex-1 bg-canvas pt-safe">
      <SkeletonGroup className="flex-1">
        <SheetBody className="pt-12">
          <Skeleton className="size-16 rounded-full" />
          <View className="w-full items-center">
            <Skeleton line="status" className="w-4/5" />
            <Skeleton line="status" className="w-1/2" />
          </View>
          <View className="w-full max-w-85 items-center">
            <Skeleton line="body" className="w-full" />
            <Skeleton line="body" className="w-2/3" />
          </View>
          <View className="mt-2.5 w-full gap-2.5">
            <Skeleton className="h-14 rounded-full" />
            <Skeleton className="h-14 rounded-full" />
          </View>
        </SheetBody>
      </SkeletonGroup>
    </View>
  );
}
