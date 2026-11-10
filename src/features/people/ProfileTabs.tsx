import { Fragment, useState } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Glass } from "@/components/layout/Glass";
import { BasketRow } from "@/components/market/BasketRow";
import { PostCard } from "@/components/social/PostCard";
import type { Basket } from "@/types/basket";
import type { Post } from "@/types/social";
import { ProfileEmpty, type ProfileTab } from "./ProfileEmpty";

const TABS: ProfileTab[] = ["Posts", "Created", "Holding"];

type ProfileTabsProps = { posts: Post[]; created: Basket[]; held: Basket[]; mine: boolean; first: string };

// Tab pills, then one panel with the chosen list split by hairlines, or an empty state.
export function ProfileTabs({ posts, created, held, mine, first }: ProfileTabsProps) {
  const [tab, setTab] = useState<ProfileTab>("Posts");
  const rows =
    tab === "Posts"
      ? posts.map((p) => <PostCard key={p.id} post={p} bare />)
      : (tab === "Created" ? created : held).map((b) => <BasketRow key={b.id} basket={b} />);
  return (
    <View className="gap-3 px-4">
      <SegmentedControl block options={TABS} value={tab} onChange={(v) => setTab(v as ProfileTab)} />
      <Glass>
        {rows.length ? (
          rows.map((row, i) => (
            <Fragment key={i}>
              {i > 0 ? <View className="h-px bg-line" /> : null}
              {row}
            </Fragment>
          ))
        ) : (
          <ProfileEmpty tab={tab} mine={mine} first={first} />
        )}
      </Glass>
    </View>
  );
}
