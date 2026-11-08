import { useState } from "react";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { PostCard } from "@/components/social/PostCard";
import { totalReactions } from "@/lib/reactions";
import { useMyPosts } from "@/services/my-posts";
import { listPosts } from "@/services/social";

const TABS = ["Following", "Everyone", "Top this week"];

// Figma Feed as glass post cards. No Post button: posts come from buys and sells with an optional note (a web change).
export default function FeedScreen() {
  const [tab, setTab] = useState(TABS[0]);
  const posts = [...useMyPosts(), ...listPosts()];
  const visible = tab === TABS[2] ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;
  return (
    <Screen header={<MainAppBar title="Feed" />} className="gap-4 px-4">
      <SegmentedControl options={TABS} value={tab} onChange={setTab} />
      {visible.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </Screen>
  );
}
