import { View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { BasketOfWeek } from "@/features/baskets/BasketOfWeek";
import { BasketShelf } from "@/features/baskets/BasketShelf";
import { BuildCard } from "@/features/baskets/BuildCard";
import { EntryCard } from "@/features/baskets/EntryCard";
import { filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { useBaskets } from "@/services/catalog";
import { useBookmarks } from "@/services/bookmarks";
import { useCurrentUser } from "@/services/session";

const SHELVES: BasketTab[] = ["Curated", "Trending", "Community", "Yours"];

// Baskets: the basket of the week, Build your own and Learn, your saved baskets, then a shelf per type; See all opens that type in full.
export default function BasketsScreen() {
  const router = useRouter();
  const me = useCurrentUser().handle;
  const all = useBaskets();
  const featured = all.find((b) => b.featured);
  const saved = useBookmarks();
  const shelf = (t: BasketTab) => filterBaskets(all, t, "best", me).filter((b) => b.id !== featured?.id);
  return (
    <Screen header={<MainAppBar title="Baskets" />} className="gap-7">
      <View className="gap-4">
        {featured ? <BasketOfWeek basket={featured} /> : null}
        <View className="gap-2.5 px-4">
          <BuildCard />
          <EntryCard icon="sparkle" title="New to baskets?" detail="Learn the basics in a few minutes" href="/learn" />
        </View>
      </View>
      <BasketShelf title="Saved" baskets={all.filter((b) => saved.includes(b.id))} onSeeAll={() => router.push({ pathname: "/collection/[type]", params: { type: "Saved" } })} />
      {SHELVES.map((t) => (
        <BasketShelf key={t} title={t} baskets={shelf(t)} onSeeAll={() => router.push({ pathname: "/collection/[type]", params: { type: t } })} />
      ))}
    </Screen>
  );
}
