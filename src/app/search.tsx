import { useState } from "react";
import { View } from "react-native";
import { SearchField } from "@/components/forms/SearchField";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Text } from "@/components/ui/Text";
import { SearchHitRow } from "@/features/search/SearchHitRow";
import { searchCatalog, trendingHits } from "@/services/search";

// Search as its own page: back and title, the field, trending before you type, then baskets and stocks that match.
export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const hits = query ? searchCatalog(query) : trendingHits();
  return (
    <Screen bottom="none" className="gap-2" header={<AppBar left={<BackButton />} title="Search" />}>
      <View className="px-4 pb-3">
        <SearchField value={query} onChange={setQuery} placeholder="Search baskets and stocks" autoFocus />
      </View>
      <Text className="px-4 pb-1 text-small font-semibold text-ink-3">{query ? "Results" : "Trending"}</Text>
      <View>
        {hits.map((h) => (
          <SearchHitRow key={h.id} hit={h} />
        ))}
      </View>
      {query && !hits.length ? <Text className="px-4 py-10 text-center text-ink-2">Nothing matches “{query}”.</Text> : null}
    </Screen>
  );
}
