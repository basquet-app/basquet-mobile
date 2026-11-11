import { useState } from "react";
import { ScrollView, View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { PostCard } from "@/components/social/PostCard";
import { Text } from "@/components/ui/Text";
import { FollowingStrip } from "@/features/feed/FollowingStrip";
import { totalReactions } from "@/lib/reactions";
import { useFollowing } from "@/services/follows";
import { useMyPosts } from "@/services/my-posts";
import { getCurrentUser } from "@/services/session";
import { listPeopleByHandle, listPosts } from "@/services/social";

const TABS = ["Following", "Everyone", "Top this week"];

// Feed: people you follow as faces (tap one to see only them), view pills, then posts. Following shows you and the people you follow.
export default function FeedScreen() {
  const [tab, setTab] = useState(TABS[0]);
  const [person, setPerson] = useState<string | null>(null);
  const following = useFollowing();
  // Who Following lists is fixed until you switch tabs, so unfollowing from a post doesn't pull posts out from under you.
  const [listed, setListed] = useState(following);
  const me = getCurrentUser().handle;
  const posts = [...useMyPosts(), ...listPosts()].filter((p) => {
    if (person) return p.author.handle === person;
    return tab !== TABS[0] || p.author.handle === me || listed.includes(p.author.handle);
  });
  const visible = tab === TABS[2] ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;
  return (
    <Screen header={<MainAppBar title="Feed" />} className="gap-5">
      <FollowingStrip people={listPeopleByHandle(following)} selected={person} onSelect={setPerson} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-4">
        <SegmentedControl
          options={TABS}
          value={tab}
          onChange={(next) => {
            setTab(next);
            setListed(following);
          }}
          className="flex-nowrap"
        />
      </ScrollView>
      <View className="gap-3 px-4">
        {visible.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
        {visible.length ? null : <Text className="py-6 text-center text-ink-2">No posts here yet. Follow people from Everyone.</Text>}
      </View>
    </Screen>
  );
}
