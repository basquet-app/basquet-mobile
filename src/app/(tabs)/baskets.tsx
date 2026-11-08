import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { BasketRow } from "@/components/market/BasketRow";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Text } from "@/components/ui/Text";
import { BASKET_TABS, filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { listBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";

export default function BasketsScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<BasketTab>("All");
  const visible = filterBaskets(listBaskets(), tab, "best", getCurrentUser().handle);
  // Featured first, like the web explorer.
  const rows = [...visible].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return (
    <Screen header={<MainAppBar title="Baskets" action={<Button size="sm" icon="plus" label="Build a basket" onPress={() => router.push("/build")} />} />}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 px-5">
        {BASKET_TABS.map((t) => (
          <Chip key={t} selected={t === tab} onPress={() => setTab(t)}>
            {t}
          </Chip>
        ))}
      </ScrollView>
      <View>
        {rows.map((b) => (
          <BasketRow key={b.id} basket={b} spark />
        ))}
        {rows.length ? null : <Text className="px-5 py-10 text-center text-ink-2">No baskets here yet. Build your own from any stocks you like.</Text>}
      </View>
    </Screen>
  );
}
