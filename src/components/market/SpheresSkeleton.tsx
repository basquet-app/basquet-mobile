import { View } from "react-native";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";
import type { StockIconSize } from "./StockIcon";

const SIZES = { 20: "size-5", 24: "size-6", 28: "size-7", 32: "size-8", 36: "size-9", 40: "size-10", 44: "size-11" };

// Spheres while loading: the same overlapping circles with the canvas rim between them.
export function SpheresSkeleton({ count = 3, size = 32 }: { count?: number; size?: StockIconSize }) {
  return (
    <View className="flex-row items-center">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className={cn("rounded-full border-2 border-canvas", SIZES[size], i > 0 && "-ml-2")} />
      ))}
    </View>
  );
}
