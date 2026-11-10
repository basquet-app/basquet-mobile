import { Fragment, useState } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Glass } from "@/components/layout/Glass";
import { BasketRow } from "@/components/market/BasketRow";
import { PostCard } from "@/components/social/PostCard";
import { Text } from "@/components/ui/Text";
import type { Basket } from "@/types/basket";
import type { Post } from "@/types/social";

const TABS = ["Posts", "Created", "Holding"] as const;
type Tab = (typeof TABS)[number];
const EMPTY: Record<Tab, string> = { Posts: "No posts yet.", Created: "No baskets created yet.", Holding: "Not holding any baskets yet." };

type ProfileTabsProps = { posts: Post[]; created: Basket[]; held: Basket[] };

// One panel: the tab pills on top, the chosen list below, rows split by hairlines.
export function ProfileTabs({ posts, created, held }: ProfileTabsProps) {
  const [tab, setTab] = useState<Tab>("Posts");
  const rows =
    tab === "Posts"
      ? posts.map((p) => <PostCard key={p.id} post={p} bare />)
      : (tab === "Created" ? created : held).map((b) => <BasketRow key={b.id} basket={b} />);
  return (
    <Glass className="mx-4">
      <SegmentedControl block options={TABS} value={tab} onChange={(v) => setTab(v as Tab)} className="m-1.5 border-0" />
      <View className="border-t border-glass-line">
        {rows.length ? (
          rows.map((row, i) => (
            <Fragment key={i}>
              {i > 0 ? <View className="h-px bg-line" /> : null}
              {row}
            </Fragment>
          ))
        ) : (
          <Text className="py-8 text-center text-ink-2">{EMPTY[tab]}</Text>
        )}
      </View>
    </Glass>
  );
}
