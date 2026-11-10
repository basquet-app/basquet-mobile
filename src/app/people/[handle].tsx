import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { ProfileRank } from "@/features/people/ProfileRank";
import { ProfileStats } from "@/features/people/ProfileStats";
import { ProfileTabs } from "@/features/people/ProfileTabs";
import { atHandle, hashString } from "@/lib/identity";
import { getBasketsByIds, listBasketsBy } from "@/services/catalog";
import { getMyRank, getPerson, listBasketIdsHeldBy, listPostsBy } from "@/services/social";

// Someone's profile: who they are, rank, counts, Follow, then tabs for posts and baskets.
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
        <View className="gap-4">
          <View className="flex-row items-center gap-3">
            <Avatar name={person.name} size="xl" />
            <View className="min-w-0 flex-1 gap-0.5">
              <Text numberOfLines={1} className="text-title font-semibold">
                {person.name}
              </Text>
              <Text numberOfLines={1} className="text-control text-ink-2">
                {atHandle(person.handle)}
              </Text>
            </View>
            <FollowButton person={person} size="sm" />
          </View>
          {rank ? <ProfileRank leader={rank} /> : null}
        </View>
        <ProfileStats
          stats={[
            { label: "Followers", value: followers },
            { label: "Created", value: baskets.length },
            { label: "Holding", value: held.length },
            { label: "Posts", value: posts.length },
          ]}
        />
      </View>

      <ProfileTabs posts={posts} created={baskets} held={held} />
    </Screen>
  );
}
