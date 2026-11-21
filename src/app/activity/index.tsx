import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRowSkeleton } from "@/components/layout/GlassRowSkeleton";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Chip } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { ActivityRow } from "@/features/activity/ActivityRow";
import { ACTIVITY_FILTERS, groupByDay, matchesFilter, type ActivityFilter } from "@/lib/activity-groups";
import { useActivity } from "@/services/activity";

// Everything that moved your money, by day and filterable by kind; a row opens its detail (or Gifts for a gift).
export default function ActivityScreen() {
  const router = useRouter();
  const { items, loading } = useActivity();
  const [filter, setFilter] = useState<ActivityFilter>("All");
  const groups = useMemo(() => groupByDay(items.filter((i) => matchesFilter(i, filter))), [items, filter]);

  return (
    <Screen header={<AppBar left={<BackButton />} title="Activity" />} bottom="none" className="gap-5">
      {items.length ? (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 px-4">
            {ACTIVITY_FILTERS.map((f) => (
              <Chip key={f} selected={f === filter} onPress={() => setFilter(f)}>
                {f}
              </Chip>
            ))}
          </ScrollView>
          {groups.length ? (
            groups.map((g) => (
              <View key={g.label} className="gap-2.5 px-4">
                <Text className="text-small font-medium text-ink-2">{g.label}</Text>
                <GlassList radius="lg">
                  {g.items.map((item) => (
                    <ActivityRow key={item.id} item={item} />
                  ))}
                </GlassList>
              </View>
            ))
          ) : (
            <Text className="px-4 pt-6 text-center text-control text-ink-2">No {filter.toLowerCase()} yet.</Text>
          )}
        </>
      ) : loading ? (
        <SkeletonGroup>
          <GlassList radius="lg" className="mx-4">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <GlassRowSkeleton key={i} />
            ))}
          </GlassList>
        </SkeletonGroup>
      ) : (
        <EmptyState size="page" icon="swap" title="No activity yet" line="Your buys, sells, gifts, deposits and withdrawals will show up here." action={{ label: "Deposit", onPress: () => router.push("/deposit") }} />
      )}
    </Screen>
  );
}
