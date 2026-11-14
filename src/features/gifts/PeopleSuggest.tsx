import { useQuery } from "@tanstack/react-query";
import { Pressable, View } from "react-native";
import { api } from "@/api/client";
import type { SearchDto } from "@/api/types";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { useFollowingPeople } from "@/services/follows";
import { useCurrentUser } from "@/services/session";
import type { Person } from "@/types/person";

const SHOWN = 4;

// Basquet people matching what's typed in To (people you follow first when it's empty), so a gift goes to the right account.
export function PeopleSuggest({ query, onPick }: { query: string; onPick: (person: Person) => void }) {
  const q = query.trim().replace(/^@/, "");
  const me = useCurrentUser().handle;
  const following = useFollowingPeople();
  const found = useQuery({
    queryKey: ["people-search", q],
    queryFn: async () => (await api<SearchDto>(`/search?q=${encodeURIComponent(q)}`)).people,
    enabled: q.length > 0,
    placeholderData: (previous) => previous,
  }).data;
  const people = (q ? (found ?? []) : following).filter((p) => p.handle !== me).slice(0, SHOWN);
  if (!people.length) return null;
  return (
    <View className="overflow-hidden rounded-md border border-glass-line bg-surface-2 shadow-lg">
      {!q ? <Text className="px-4 pt-3 pb-1 text-caption font-semibold tracking-label text-ink-3 uppercase">People you follow</Text> : null}
      {people.map((p, i) => (
        <Pressable
          key={p.handle}
          accessibilityRole="button"
          accessibilityLabel={`Send to ${p.name}`}
          onPress={() => (tap(), onPick(p))}
          className={i ? "flex-row items-center gap-3 border-t border-line px-4 py-2.5 active:bg-glass-3" : "flex-row items-center gap-3 px-4 py-2.5 active:bg-glass-3"}
        >
          <Avatar name={p.name} src={p.avatar} size="md" />
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="text-control font-semibold">
              {p.name}
            </Text>
            <Text numberOfLines={1} className="text-small text-ink-3">
              @{p.handle} on Basquet
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
