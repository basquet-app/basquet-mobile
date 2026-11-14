import { EmptyState } from "@/components/ui/EmptyState";
import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { BasketCard } from "@/components/market/BasketCard";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BuildCard } from "@/features/baskets/BuildCard";
import { BASKET_TABS, filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { useBaskets } from "@/services/catalog";
import { useBookmarks } from "@/services/bookmarks";
import { useCurrentUser } from "@/services/session";

// See all from a Baskets shelf: every basket of that type (or your saved ones) as the detailed card.
export default function CollectionScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const router = useRouter();
  const saved = useBookmarks();
  const tab = (BASKET_TABS as readonly string[]).includes(type) ? (type as BasketTab) : "All";
  const all = useBaskets();
  const me = useCurrentUser().handle;
  const rows = type === "Saved" ? all.filter((b) => saved.includes(b.id)) : filterBaskets(all, tab, "best", me);
  return (
    <Screen backdrop bottom="none" header={<AppBar left={<BackButton />} title={type === "Saved" ? "Saved" : tab === "All" ? "Baskets" : tab} />}>
      <View className="gap-4 px-4">
        {tab === "Yours" ? <BuildCard /> : null}
        {rows.map((b) => (
          <BasketCard key={b.id} basket={b} description />
        ))}
        {rows.length ? null : type === "Saved" ? (
          <EmptyState icon="bookmark" title="Nothing saved yet" line="Tap the bookmark on a basket to keep it here." action={{ label: "Explore baskets", onPress: () => router.push("/baskets") }} />
        ) : tab === "Yours" ? (
          <EmptyState icon="basket" title="You haven’t built a basket yet" line="Pick a few stocks and set the weights. It takes a minute." />
        ) : (
          <EmptyState icon="basket" title="No baskets here yet" line="New baskets show up here as they are added." />
        )}
      </View>
    </Screen>
  );
}
