import { View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { BasketCard } from "@/components/market/BasketCard";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { BasketShelf } from "@/features/baskets/BasketShelf";
import { BuildCard } from "@/features/baskets/BuildCard";
import { filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { listBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";

const SHELVES: BasketTab[] = ["Curated", "Trending", "Community", "Yours"];

// Baskets: the basket of the week, Build your own, then a shelf per type; See all opens that type in full.
export default function BasketsScreen() {
  const router = useRouter();
  const me = getCurrentUser().handle;
  const all = listBaskets();
  const featured = all.find((b) => b.featured);
  const shelf = (t: BasketTab) => filterBaskets(all, t, "best", me).filter((b) => b.id !== featured?.id);
  return (
    <Screen header={<MainAppBar title="Baskets" />} className="gap-7">
      <View className="gap-4 px-4">
        {featured ? <BasketCard basket={featured} description /> : null}
        <BuildCard />
      </View>
      {SHELVES.map((t) => (
        <BasketShelf key={t} title={t} baskets={shelf(t)} onSeeAll={() => router.push({ pathname: "/collection/[type]", params: { type: t } })} />
      ))}
    </Screen>
  );
}
