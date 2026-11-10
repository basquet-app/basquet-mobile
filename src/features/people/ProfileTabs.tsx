import { useState } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { GlassList } from "@/components/layout/GlassList";
import { BasketRow } from "@/components/market/BasketRow";
import { PostCard } from "@/components/social/PostCard";
import { Text } from "@/components/ui/Text";
import type { Basket } from "@/types/basket";
import type { Post } from "@/types/social";

const TABS = ["Posts", "Created", "Holding"] as const;
type Tab = (typeof TABS)[number];

type ProfileTabsProps = { posts: Post[]; created: Basket[]; held: Basket[] };

function Empty({ children }: { children: string }) {
  return <Text className="py-8 text-center text-ink-2">{children}</Text>;
}

function BasketList({ baskets, empty }: { baskets: Basket[]; empty: string }) {
  if (!baskets.length) return <Empty>{empty}</Empty>;
  return (
    <GlassList>
      {baskets.map((b) => (
        <BasketRow key={b.id} basket={b} />
      ))}
    </GlassList>
  );
}

// Posts, baskets they created and baskets they hold, switched by pills under the profile header.
export function ProfileTabs({ posts, created, held }: ProfileTabsProps) {
  const [tab, setTab] = useState<Tab>("Posts");
  return (
    <View className="gap-4 border-t border-glass-line px-4 pt-5 mt-6">
      <SegmentedControl options={TABS} value={tab} onChange={(v) => setTab(v as Tab)} />
      {tab === "Posts" ? (
        <View className="gap-3">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
          {posts.length ? null : <Empty>No posts yet.</Empty>}
        </View>
      ) : null}
      {tab === "Created" ? <BasketList baskets={created} empty="No baskets created yet." /> : null}
      {tab === "Holding" ? <BasketList baskets={held} empty="Not holding any baskets yet." /> : null}
    </View>
  );
}
