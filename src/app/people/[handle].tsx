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
import { atHandle, hashString } from "@/lib/identity";
import { getPerson, listPostsBy } from "@/services/social";

// Someone's profile: who they are, Follow, and their trades and notes.
export default function PersonScreen() {
  const { handle } = useLocalSearchParams<{ handle: string }>();
  const person = getPerson(handle);
  if (!person) return null;
  const posts = listPostsBy(handle);
  // Dummy counts until profiles come from the API.
  const followers = 40 + (hashString(handle) % 900);
  return (
    <Screen backdrop bottom="none" header={<AppBar left={<BackButton />} />}>
      <View className="items-center gap-3 px-4">
        <Avatar name={person.name} size="2xl" />
        <View className="items-center gap-0.5">
          <Text className="text-heading font-semibold">{person.name}</Text>
          <Text className="text-small text-ink-2">
            {atHandle(person.handle)} · {followers.toLocaleString("en-US")} followers · {posts.length} {posts.length === 1 ? "post" : "posts"}
          </Text>
        </View>
        <FollowButton person={person} size="md" className="mt-1 min-w-32" />
      </View>
      <Section title="Posts" className="pt-4">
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
