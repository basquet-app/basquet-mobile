import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { ProfileCard } from "@/features/people/ProfileCard";
import { ProfileMenu } from "@/features/people/ProfileMenu";
import { ProfileTabs } from "@/features/people/ProfileTabs";
import { basketsBy, useBaskets } from "@/services/catalog";
import { useHoldings } from "@/services/holders";
import { useCurrentUser } from "@/services/session";
import { useProfile, useUserPosts } from "@/services/social";

// Someone's profile: one card for who they are, then tabs for their posts, the baskets they made and the ones they hold.
export default function PersonScreen() {
  const { handle } = useLocalSearchParams<{ handle: string }>();
  const profile = useProfile(handle);
  const posts = useUserPosts(handle);
  const created = basketsBy(useBaskets(), handle);
  const held = useHoldings(handle);
  const me = useCurrentUser();
  if (!profile) return null;
  const { person } = profile;
  return (
    <Screen backdrop bottom="none" header={<AppBar left={<BackButton />} right={handle === me.handle ? undefined : <ProfileMenu person={person} />} />}>
      <ProfileCard
        person={person}
        stats={[
          { label: "followers", value: profile.followers },
          { label: "following", value: profile.following },
          { label: "created", value: created.length },
        ]}
      />
      <ProfileTabs posts={posts} created={created} held={held} mine={handle === me.handle} first={person.name.split(" ")[0] ?? person.name} />
    </Screen>
  );
}
