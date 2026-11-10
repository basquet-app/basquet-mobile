import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { ProfileCard } from "@/features/people/ProfileCard";
import { ProfileTabs } from "@/features/people/ProfileTabs";
import { hashString } from "@/lib/identity";
import { getBasketsByIds, listBasketsBy } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";
import { getMyRank, getPerson, listBasketIdsHeldBy, listPostsBy } from "@/services/social";

// Someone's profile: one card for who they are and how they're doing, then tabs for posts and baskets.
export default function PersonScreen() {
  const { handle } = useLocalSearchParams<{ handle: string }>();
  const person = getPerson(handle);
  if (!person) return null;
  const created = listBasketsBy(handle);
  const held = getBasketsByIds(listBasketIdsHeldBy(handle));
  // Dummy count until profiles come from the API.
  const followers = 40 + (hashString(handle) % 900);
  return (
    <Screen backdrop bottom="none" header={<AppBar left={<BackButton />} />}>
      <ProfileCard
        person={person}
        rank={getMyRank(handle)}
        stats={[
          { label: "followers", value: followers },
          { label: "created", value: created.length },
          { label: "holding", value: held.length },
        ]}
      />
      <ProfileTabs posts={listPostsBy(handle)} created={created} held={held} mine={handle === getCurrentUser().handle} first={person.name.split(" ")[0] ?? person.name} />
    </Screen>
  );
}
