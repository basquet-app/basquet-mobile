import { useRef, useState, type ComponentRef } from "react";
import { ScrollView, View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { BasketCard } from "@/components/market/BasketCard";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Text } from "@/components/ui/Text";
import { BasketShelf } from "@/features/baskets/BasketShelf";
import { BuildCard } from "@/features/baskets/BuildCard";
import { BASKET_TABS, filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { listBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";

const SHELVES: BasketTab[] = ["Curated", "Trending", "Community"];

// Baskets: type pills. All shows the basket of the week, Build your own, then Curated / Trending / Community shelves; a pill shows that type in full.
export default function BasketsScreen() {
  const [tab, setTab] = useState<BasketTab>("All");
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const show = (t: BasketTab) => {
    setTab(t);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const me = getCurrentUser().handle;
  const all = listBaskets();
  const featured = all.find((b) => b.featured);
  const list = (t: BasketTab) => filterBaskets(all, t, "best", me).filter((b) => tab !== "All" || b.id !== featured?.id);
  const rows = list(tab);
  return (
    <Screen header={<MainAppBar title="Baskets" />} className="gap-7" scrollRef={scroll}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-4">
        <SegmentedControl options={BASKET_TABS} value={tab} onChange={(v) => show(v as BasketTab)} className="flex-nowrap" />
      </ScrollView>
      {tab === "All" ? (
        <>
          <View className="gap-4 px-4">
            {featured ? <BasketCard basket={featured} description /> : null}
            <BuildCard />
          </View>
          {SHELVES.map((t) => (
            <BasketShelf key={t} title={t} baskets={list(t)} onSeeAll={() => show(t)} />
          ))}
        </>
      ) : (
        <View className="gap-4 px-4">
          {tab === "Yours" ? <BuildCard /> : null}
          {rows.map((b) => (
            <BasketCard key={b.id} basket={b} description />
          ))}
          {rows.length ? null : <Text className="py-6 text-center text-ink-2">No baskets here yet.</Text>}
        </View>
      )}
    </Screen>
  );
}
