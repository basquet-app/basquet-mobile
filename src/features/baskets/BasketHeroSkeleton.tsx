import { View } from "react-native";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { Skeleton } from "@/components/ui/Skeleton";

// BasketHero while loading: logos, the name, a two-line idea, then who made it.
export function BasketHeroSkeleton() {
  return (
    <View className="gap-3 px-4">
      <SpheresSkeleton size={36} />
      <Skeleton line="page" className="w-52" />
      <View>
        <Skeleton line="lead" className="w-full" />
        <Skeleton line="lead" className="w-4/5" />
      </View>
      <View className="flex-row items-center gap-2">
        <Skeleton className="size-6 rounded-full" />
        <Skeleton line="small" className="w-44" />
      </View>
    </View>
  );
}
