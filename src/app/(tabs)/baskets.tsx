import { Fragment, useState } from "react";
import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { BasketCard } from "@/components/market/BasketCard";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { BASKET_TABS, filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { listBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";

// Figma Baskets: large title, type pills, big basket cards (the first one solid), and Build your own after it.
export default function BasketsScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<BasketTab>("All");
  const visible = filterBaskets(listBaskets(), tab, "best", getCurrentUser().handle);
  const rows = [...visible].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  const build = (
    <GlassList key="build">
      <GlassRow icon="plus" title="Build your own basket" detail="Pick up to 10 stocks and set the weights" href="/build" />
    </GlassList>
  );
  return (
    <Screen header={<MainAppBar title="Baskets" action={<Button size="sm" icon="plus" label="Build a basket" onPress={() => router.push("/build")} />} />}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-4">
        <SegmentedControl options={BASKET_TABS} value={tab} onChange={(v) => setTab(v as BasketTab)} className="flex-nowrap" />
      </ScrollView>
      <View className="gap-4 px-4">
        {rows.map((b, i) => (
          <Fragment key={b.id}>
            <BasketCard basket={b} tone={i === 0 ? "inverse" : "default"} description />
            {i === 0 ? build : null}
          </Fragment>
        ))}
        {rows.length ? null : (
          <>
            <Text className="py-6 text-center text-ink-2">No baskets here yet. Build your own from any stocks you like.</Text>
            {build}
          </>
        )}
      </View>
    </Screen>
  );
}
