import { EmptyState } from "@/components/ui/EmptyState";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { PostCard } from "@/components/social/PostCard";
import { PostCardSkeleton } from "@/components/social/PostCardSkeleton";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { FollowingStrip } from "@/features/feed/FollowingStrip";
import { totalReactions } from "@/lib/reactions";
import { useFollowingPeople } from "@/services/follows";
import { useFeed, useFeedPending } from "@/services/social";

// Everyone first: a new account follows nobody, so Following would open empty.
const TABS = ["Everyone", "Following", "Top this week"];

// Feed: people you follow as faces (tap one to see only them), view pills, then posts. Following shows you and the people you follow.
export default function FeedScreen() {
  const [tab, setTab] = useState(TABS[0]);
  const [person, setPerson] = useState<string | null>(null);
  const people = useFollowingPeople();
  const scope = tab === "Following" ? "following" : "everyone";
  const feed = useFeed(scope);
  const pending = useFeedPending(scope);
  const posts = person ? feed.filter((p) => p.author.handle === person) : feed;
  const visible = tab === TABS[2] ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;
  return (
    <Screen header={<MainAppBar title="Feed" />} className="gap-5">
      <FollowingStrip people={people} selected={person} onSelect={setPerson} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-4">
        <SegmentedControl options={TABS} value={tab} onChange={setTab} className="flex-nowrap" />
      </ScrollView>
      <View className="gap-3 px-4">
        {visible.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
        {pending ? (
          <SkeletonGroup className="gap-3">
            <PostCardSkeleton />
            <PostCardSkeleton />
            <PostCardSkeleton />
          </SkeletonGroup>
        ) : visible.length ? null : person ? (
          <EmptyState icon="send" title="No posts yet" line={`Nothing from @${person} here. Tap their photo again to see everyone.`} action={{ label: "Show everyone", onPress: () => setPerson(null) }} />
        ) : tab === "Following" ? (
          <EmptyState icon="users" title="Nobody to show yet" line="Follow people and their trades and notes show up here." action={{ label: "See everyone", onPress: () => setTab(TABS[0]) }} />
        ) : (
          <EmptyState icon="send" title="No posts yet" line="Buys, sells and notes from everyone on Basquet show up here. Buy a basket and say why to start it off." />
        )}
      </View>
    </Screen>
  );
}
