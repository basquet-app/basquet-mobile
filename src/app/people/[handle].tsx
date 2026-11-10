import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { FollowButton } from "@/components/social/FollowButton";
import { PostCard } from "@/components/social/PostCard";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { ProfileBaskets } from "@/features/people/ProfileBaskets";
import { ProfileRank } from "@/features/people/ProfileRank";
import { ProfileStats } from "@/features/people/ProfileStats";
import { atHandle, hashString } from "@/lib/identity";
import { getBasketsByIds, listBasketsBy } from "@/services/catalog";
import { getMyRank, getPerson, listBasketIdsHeldBy, listPostsBy } from "@/services/social";

// Someone's profile: who they are, rank, counts, Follow, baskets made and held, and posts.
export default function PersonScreen() {
  const { handle } = useLocalSearchParams<{ handle: string }>();
  const person = getPerson(handle);
  if (!person) return null;
  const posts = listPostsBy(handle);
  const baskets = listBasketsBy(handle);
  const held = getBasketsByIds(listBasketIdsHeldBy(handle));
  const rank = getMyRank(handle);
  // Dummy count until profiles come from the API.
  const followers = 40 + (hashString(handle) % 900);
  return (
    <Screen backdrop bottom="none" header={<AppBar left={<BackButton />} />}>
      <View className="gap-5 px-4">
        <View className="items-center gap-3">
          <View className="rounded-full border-2 border-lime p-1">
            <Avatar name={person.name} size="2xl" />
          </View>
          <View className="items-center gap-0.5">
            <Text className="text-heading font-semibold">{person.name}</Text>
            <Text className="text-control text-ink-2">{atHandle(person.handle)}</Text>
          </View>
          {rank ? <ProfileRank leader={rank} /> : null}
        </View>
        <ProfileStats
          stats={[
            { label: "Followers", value: followers },
            { label: "Made", value: baskets.length },
            { label: "Holds", value: held.length },
            { label: "Posts", value: posts.length },
          ]}
        />
        <FollowButton person={person} size="lg" className="w-full" />
      </View>

      <ProfileBaskets title="Baskets made" baskets={baskets} />
      <ProfileBaskets title="Holding" baskets={held} />

      <Section title="Posts" className="pt-6">
        <View className="gap-3 px-4">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
          {posts.length ? null : <Text className="py-6 text-center text-ink-2">No posts yet.</Text>}
        </View>
      </Section>
    </Screen>
  );
}
