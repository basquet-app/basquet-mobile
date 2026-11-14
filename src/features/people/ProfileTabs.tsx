import { useState } from "react";
import { View } from "react-native";
import { Pressable } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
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

// Text tabs with counts (lime underline on the open one), then posts as feed cards, or baskets in one list, or an empty state.
export function ProfileTabs({ posts, created, held, mine, first, loading }: ProfileTabsProps) {
  const [tab, setTab] = useState<ProfileTab>("Posts");
  const baskets = tab === "Created" ? created : held;
  const empty = <ProfileEmpty tab={tab} mine={mine} first={first} />;
  const pending = tab === "Posts" ? loading?.posts : tab === "Holding" && loading?.held;
  const counts: Record<ProfileTab, number> = { Posts: posts.length, Created: created.length, Holding: held.length };
  return (
    <View className="gap-4 px-4">
      <View className="flex-row gap-6 border-b border-line">
        {TABS.map((t) => (
          <Pressable key={t} accessibilityRole="tab" accessibilityState={{ selected: tab === t }} onPress={() => (tap(), setTab(t))} className={cn("-mb-px border-b-2 pb-2.5", tab === t ? "border-lime" : "border-transparent")}>
            <Text className={cn("text-control", tab === t ? "font-semibold" : "font-medium text-ink-3")}>
              {t} <Text className="text-control text-ink-3">{counts[t]}</Text>
            </Text>
          </Pressable>
        ))}
      </View>
      {pending ? (
        <ProfileTabsSkeleton posts={tab === "Posts"} />
      ) : tab === "Posts" ? (
        posts.length ? posts.map((p) => <PostCard key={p.id} post={p} hideFollow />) : <Glass>{empty}</Glass>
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
