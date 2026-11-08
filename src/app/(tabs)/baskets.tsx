import { useState } from "react";
import { ScrollView, View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { BasketCard } from "@/components/market/BasketCard";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Text } from "@/components/ui/Text";
import { BuildCard } from "@/features/baskets/BuildCard";
import { BASKET_TABS, filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { listBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";

// Baskets: large title, type pills, the white Build your own card first, then every basket as a glass card.
export default function BasketsScreen() {
  const [tab, setTab] = useState<BasketTab>("All");
  const visible = filterBaskets(listBaskets(), tab, "best", getCurrentUser().handle);
  const rows = [...visible].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return (
    <Screen header={<MainAppBar title="Baskets" />}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-4">
        <SegmentedControl options={BASKET_TABS} value={tab} onChange={(v) => setTab(v as BasketTab)} className="flex-nowrap" />
      </ScrollView>
      <View className="gap-4 px-4">
        <BuildCard />
        {rows.map((b) => (
          <BasketCard key={b.id} basket={b} description />
        ))}
        {rows.length ? null : <Text className="py-6 text-center text-ink-2">No baskets here yet.</Text>}
      </View>
    </Screen>
  );
}
