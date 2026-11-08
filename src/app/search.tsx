import { useState } from "react";
import { ScrollView, View } from "react-native";
import { SearchField } from "@/components/forms/SearchField";
import { Text } from "@/components/ui/Text";
import { SearchHitRow } from "@/features/search/SearchHitRow";
import { searchCatalog, trendingHits } from "@/services/search";

// Search sheet from the header: trending before you type, then baskets and stocks that match.
export default function SearchSheet() {
  const [query, setQuery] = useState("");
  const hits = query ? searchCatalog(query) : trendingHits();
  return (
    // One scroll view for the sheet (form sheets size their first scroll view to the sheet); the field stays pinned.
    <ScrollView keyboardShouldPersistTaps="handled" stickyHeaderIndices={[0]} contentContainerClassName="pb-12">
      <View className="bg-surface px-4 pt-6 pb-4">
        <SearchField value={query} onChange={setQuery} placeholder="Search baskets and stocks" autoFocus />
      </View>
      <Text className="px-4 pb-2 text-small font-semibold text-ink-3">{query ? "Results" : "Trending"}</Text>
      {hits.map((h) => (
        <SearchHitRow key={h.id} hit={h} />
      ))}
      {query && !hits.length ? <Text className="px-4 py-10 text-center text-ink-2">Nothing matches “{query}”.</Text> : null}
    </ScrollView>
  );
}
