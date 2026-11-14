import { View } from "react-native";
import { PostCard } from "@/components/social/PostCard";
import { PostCardSkeleton } from "@/components/social/PostCardSkeleton";
import { Avatar } from "@/components/ui/Avatar";
import { HolderCount } from "@/components/market/HolderCount";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { useHolders } from "@/services/holders";
import { useBasketPosts, useBasketPostsPending } from "@/services/social";
import type { Basket } from "@/types/basket";
import { FeedEmptyArt } from "./FeedEmptyArt";

// Posts about this basket, including a trade you just shared; a the web's empty state (art, one line, a few holders) otherwise.
export function BasketFeed({ basket }: { basket: Basket }) {
  const posts = useBasketPosts(basket.id);
  const holders = useHolders(basket.id);
  const pending = useBasketPostsPending(basket.id);
  if (pending)
    return (
      <SkeletonGroup className="gap-3">
        <PostCardSkeleton />
        <PostCardSkeleton />
      </SkeletonGroup>
    );
  if (posts.length) return <View className="gap-3">{posts.map((p) => <PostCard key={p.id} post={p} />)}</View>;
  return (
    <View className="items-center gap-3 py-10">
      <FeedEmptyArt />
      <Text className="text-section font-semibold">No posts yet</Text>
      <Text className="max-w-85 text-center text-ink-2">Trades and notes about {basket.name} show up here.</Text>
      <View className="mt-1 flex-row items-center gap-2">
        <View className="flex-row">
          {holders.map((h, i) => (
            <Avatar key={h.handle} name={h.name} src={h.avatar} size="sm" className={i ? "-ml-1.5 border-2 border-canvas" : "border-2 border-canvas"} />
          ))}
        </View>
        <HolderCount count={basket.holders} />
      </View>
    </View>
  );
}
