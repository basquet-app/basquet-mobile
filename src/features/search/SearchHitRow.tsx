import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import type { SearchHit } from "@/services/search";

export function SearchHitRow({ hit }: { hit: SearchHit }) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push(hit.href as Href);
      }}
      className="flex-row items-center gap-3 px-4 py-3 active:bg-glass"
    >
      {hit.person ? <Avatar name={hit.person.name} src={hit.person.avatar} size="md" /> : <Spheres items={hit.items} size={28} />}
      <View className="min-w-0 flex-1 gap-0.5">
        <Text numberOfLines={1} className="font-semibold">
          {hit.title}
        </Text>
        <Text numberOfLines={1} className="text-small text-ink-2">
          {hit.caption}
        </Text>
      </View>
      {hit.change !== undefined ? <Delta value={hit.change} size="sm" /> : null}
    </Pressable>
  );
}
