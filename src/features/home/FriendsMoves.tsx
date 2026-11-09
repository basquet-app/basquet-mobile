import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { Section } from "@/components/layout/Section";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { listFriendMoves } from "@/services/social";

// What people you follow just did, in one line each; tap a row for the basket, See all for the Feed.
export function FriendsMoves() {
  const router = useRouter();
  return (
    <Section title="Friends" action={{ label: "See all", onPress: () => router.push("/feed") }}>
      <GlassList radius="lg" className="mx-4">
        {listFriendMoves().map((p) => (
          <Pressable
            key={p.id}
            onPress={() => {
              tap();
              router.push((p.subject.type === "basket" ? `/basket/${p.subject.id}` : "/feed") as Href);
            }}
            className="flex-row items-center gap-3 px-4 py-3 active:bg-glass-2"
          >
            <Avatar name={p.author.name} size="md" />
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-control text-ink-2">
                <Text className="text-control font-semibold">{p.author.name.split(" ")[0]}</Text> {p.action.toLowerCase()}{" "}
                <Text className="text-control font-semibold">{p.subject.name}</Text>
              </Text>
            </View>
            <Text className="text-caption text-ink-3">{p.time}</Text>
          </Pressable>
        ))}
      </GlassList>
    </Section>
  );
}
