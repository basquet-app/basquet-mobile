import { Fragment, useState } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { PostCard } from "@/components/social/PostCard";
import { totalReactions } from "@/lib/reactions";
import { useMyPosts } from "@/services/my-posts";
import { listPosts } from "@/services/social";

const TABS = ["Following", "Everyone", "Top"];

// Posts come from buys and sells (with an optional note), so the feed has no composer.
export default function FeedScreen() {
  const [tab, setTab] = useState(TABS[0]);
  const posts = [...useMyPosts(), ...listPosts()];
  const visible = tab === "Top" ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;
  return (
    <Screen header={<MainAppBar title="Feed" />} className="gap-3 px-4">
      <SegmentedControl options={TABS} value={tab} onChange={setTab} />
      <View>
        {visible.map((p, i) => (
          <Fragment key={p.id}>
            {i ? <View className="h-px bg-line" /> : null}
            <PostCard post={p} />
          </Fragment>
        ))}
      </View>
    </Screen>
  );
}
