import { Button } from "@/components/ui/Button";
import { useGoBack } from "@/hooks/useGoBack";
import { StatusView } from "@/components/dialogs/StatusView";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Skeleton, SkeletonGroup } from "@/components/ui/Skeleton";
import { ProfileCard } from "@/features/people/ProfileCard";
import { ProfileCardSkeleton } from "@/features/people/ProfileCardSkeleton";
import { ProfileMenu } from "@/features/people/ProfileMenu";
import { ProfileTabs } from "@/features/people/ProfileTabs";
import { ProfileTabsSkeleton } from "@/features/people/ProfileTabsSkeleton";
import { basketsBy, useBaskets } from "@/services/catalog";
import { useHoldings, useHoldingsPending } from "@/services/holders";
import { useCurrentUser } from "@/services/session";
import { useProfile, useProfileMissing, useUserPosts, useUserPostsPending } from "@/services/social";

// Someone's profile: one card for who they are, then tabs for their posts, the baskets they made and the ones they hold.
export default function PersonScreen() {
  const { handle } = useLocalSearchParams<{ handle: string }>();
  const profile = useProfile(handle);
  const posts = useUserPosts(handle);
  const created = basketsBy(useBaskets(), handle);
  const held = useHoldings(handle);
  const me = useCurrentUser();
  const loading = { posts: useUserPostsPending(handle), held: useHoldingsPending(handle) };
  const missing = useProfileMissing(handle);
  const goBack = useGoBack();
  if (!profile && missing) return <StatusView kind="err" icon="users" title="We couldn’t find that person" description="They may have changed their handle or deleted their account." actions={<Button size="lg" onPress={goBack}>Go back</Button>} />;
  if (!profile)
    return (
      <Screen backdrop bottom="none" header={<AppBar left={<BackButton />} right={handle === me.handle ? undefined : <Skeleton className="size-11 rounded-full" />} />}>
        <SkeletonGroup className="gap-5">
          <ProfileCardSkeleton follow={handle !== me.handle} />
          <View className="gap-3 px-4">
            <Skeleton className="h-9 w-64" />
            <ProfileTabsSkeleton posts />
          </View>
        </SkeletonGroup>
      </Screen>
    );
  const { person } = profile;
  return (
    <Screen backdrop bottom="none" header={<AppBar left={<BackButton />} right={handle === me.handle ? undefined : <ProfileMenu person={person} />} />}>
      <ProfileCard
        person={person}
        stats={[
          { label: "followers", value: profile.followers },
          { label: "following", value: profile.following },
          { label: created.length === 1 ? "basket" : "baskets", value: created.length },
        ]}
      />
      <ProfileTabs posts={posts} created={created} held={held} mine={handle === me.handle} loading={loading} first={person.name.split(" ")[0] ?? person.name} />
    </Screen>
  );
}
