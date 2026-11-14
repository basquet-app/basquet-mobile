import { useState } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Glass } from "@/components/layout/Glass";
import { GlassList } from "@/components/layout/GlassList";
import { BasketRow } from "@/components/market/BasketRow";
import { PostCard } from "@/components/social/PostCard";
import type { Basket } from "@/types/basket";
import type { Post } from "@/types/social";
import { ProfileEmpty, type ProfileTab } from "./ProfileEmpty";
import { ProfileTabsSkeleton } from "./ProfileTabsSkeleton";

const TABS: ProfileTab[] = ["Posts", "Created", "Holding"];

type ProfileTabsProps = {
  posts: Post[];
  created: Basket[];
  held: Basket[];
  mine: boolean;
  first: string;
  /** Lists still on their way; created baskets come with the catalog. */
  loading?: { posts: boolean; held: boolean };
};

// Tab pills, then posts as feed cards, or baskets in one list, or an empty state.
export function ProfileTabs({ posts, created, held, mine, first, loading }: ProfileTabsProps) {
  const [tab, setTab] = useState<ProfileTab>("Posts");
  const baskets = tab === "Created" ? created : held;
  const empty = <ProfileEmpty tab={tab} mine={mine} first={first} />;
  const pending = tab === "Posts" ? loading?.posts : tab === "Holding" && loading?.held;
  return (
    <View className="gap-3 px-4">
      <SegmentedControl block options={TABS} value={tab} onChange={(v) => setTab(v as ProfileTab)} />
      {pending ? (
        <ProfileTabsSkeleton posts={tab === "Posts"} />
      ) : tab === "Posts" ? (
        posts.length ? posts.map((p) => <PostCard key={p.id} post={p} />) : <Glass>{empty}</Glass>
      ) : baskets.length ? (
        <GlassList>
          {baskets.map((b) => (
            <BasketRow key={b.id} basket={b} />
          ))}
        </GlassList>
      ) : (
        <Glass>{empty}</Glass>
      )}
    </View>
  );
}
