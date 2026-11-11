import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { BasketCard } from "@/components/market/BasketCard";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Text } from "@/components/ui/Text";
import { BuildCard } from "@/features/baskets/BuildCard";
import { BASKET_TABS, filterBaskets, type BasketTab } from "@/features/baskets/filter-baskets";
import { useBaskets } from "@/services/catalog";
import { useBookmarks } from "@/services/bookmarks";
import { useCurrentUser } from "@/services/session";

// See all from a Baskets shelf: every basket of that type (or your saved ones) as the detailed card.
export default function CollectionScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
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
        {rows.length ? null : <Text className="py-6 text-center text-ink-2">No baskets here yet.</Text>}
      </View>
    </Screen>
  );
}
