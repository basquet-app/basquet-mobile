import { Fragment } from "react";
import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { BasketChart } from "./BasketChart";
import { BasketHeroSkeleton } from "./BasketHeroSkeleton";
import { BasketStockRowSkeleton } from "./BasketStockRowSkeleton";

// The basket page before the basket arrives: same bar, header, chart, tabs and docked buttons, as placeholders.
export function BasketSkeleton({ series }: { series: Record<string, number[] | undefined> }) {
  return (
    <Screen
      backdrop
      header={
        <AppBar
          left={<BackButton />}
          right={
            <View className="flex-row gap-2">
              <Skeleton className="size-11 rounded-full" />
              <Skeleton className="size-11 rounded-full" />
            </View>
          }
        />
      }
      footer={
        <Dock>
          <View className="flex-row gap-2.5">
            <Skeleton className="h-14 flex-1 rounded-full" />
            <Skeleton className="h-14 flex-1 rounded-full" />
          </View>
        </Dock>
      }
    >
      <SkeletonGroup className="gap-5">
        <BasketHeroSkeleton />
        <BasketChart series={series} />
        <View className="gap-3 px-4">
          <View className="flex-row gap-0.5">
            <Skeleton className="h-9 w-28 rounded-full" />
            <Skeleton className="h-9 w-16 rounded-full" />
          </View>
          <View>
            {[0, 1, 2].map((i) => (
              <Fragment key={i}>
                {i > 0 ? <View className="ml-13 h-px bg-line" /> : null}
                <BasketStockRowSkeleton />
              </Fragment>
            ))}
          </View>
        </View>
      </SkeletonGroup>
    </Screen>
  );
}
