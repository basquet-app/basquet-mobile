import { EmptyState } from "@/components/ui/EmptyState";
import { useState } from "react";
import { View } from "react-native";
import { SearchField } from "@/components/forms/SearchField";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BasketRowSkeleton } from "@/components/market/BasketRowSkeleton";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { SearchHitRow } from "@/features/search/SearchHitRow";
import { useSearch } from "@/services/search";

// Search as its own page: back and title, the field, trending before you type, then baskets and stocks that match.
export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const { hits, loading } = useSearch(query);
  return (
    <Screen bottom="none" className="gap-2" header={<AppBar left={<BackButton />} title="Search" />}>
      <View className="px-4 pb-3">
        <SearchField value={query} onChange={setQuery} placeholder="Search baskets and stocks" autoFocus />
      </View>
      {hits.length ? <Text className="px-4 pb-1 text-small font-semibold text-ink-3">{query ? "Results" : "Trending"}</Text> : null}
      {!hits.length && loading ? (
        <SkeletonGroup className="gap-2">
          <Skeleton line="small" className="mx-4 mb-1 w-16" />
          <View>
            {[0, 1, 2].map((i) => (
              <BasketRowSkeleton key={i} />
            ))}
          </View>
        </SkeletonGroup>
      ) : null}
      <View>
        {hits.map((h) => (
          <SearchHitRow key={h.id} hit={h} />
        ))}
      </View>
      {query && !hits.length && !loading ? <EmptyState icon="search" title="Nothing found" line={`Nothing matches “${query}”. Try a ticker like NVDA or a basket name.`} /> : null}
    </Screen>
  );
}
