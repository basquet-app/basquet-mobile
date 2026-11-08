import { View } from "react-native";
import { PostCard } from "@/components/social/PostCard";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { useMyPosts } from "@/services/my-posts";
import { listHolders, listPostsFor } from "@/services/social";
import type { Basket } from "@/types/basket";

// Posts about this basket, including a trade you just shared; a quiet empty state with a few holders otherwise.
export function BasketFeed({ basket }: { basket: Basket }) {
  const mine = useMyPosts().filter((p) => p.subject.id === basket.id);
  const posts = [...mine, ...listPostsFor(basket.id)];
  if (posts.length) return <View className="gap-3">{posts.map((p) => <PostCard key={p.id} post={p} />)}</View>;
  return (
    <View className="items-center gap-3 py-10">
      <View className="size-14 items-center justify-center rounded-full border border-glass-line bg-glass-2">
        <Icon name="users" size={24} className="text-ink-2" />
      </View>
      <Text className="text-section font-semibold">No posts yet</Text>
      <Text className="max-w-85 text-center text-ink-2">Trades and notes about {basket.name} show up here.</Text>
      <View className="mt-1 flex-row items-center gap-2">
        <View className="flex-row">
          {listHolders(basket.id).map((h, i) => (
            <Avatar key={h.handle} name={h.name} size="sm" className={i ? "-ml-1.5 border-2 border-canvas" : "border-2 border-canvas"} />
          ))}
        </View>
        <Text className="text-small text-ink-2">{basket.holders.toLocaleString("en-US")} holders</Text>
      </View>
    </View>
  );
}
