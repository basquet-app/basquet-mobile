import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import { getBasket } from "@/services/catalog";
import type { Post } from "@/types/social";
import { PostMenu } from "./PostMenu";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";

// A post: who and when, their note, then what they did and the basket or stock as an inset card, then reactions.
export function PostCard({ post }: { post: Post }) {
  const handle = atHandle(post.author.handle);
  const spark = post.subject.type === "basket" ? getBasket(post.subject.id)?.spark : undefined;
  return (
    <Glass className="gap-3.5 p-4">
      <View className="flex-row items-center gap-3">
        <Avatar name={post.author.name} size="lg" />
        <View className="min-w-0 flex-1">
          <Text numberOfLines={1} className="font-semibold">
            {post.author.name}
          </Text>
          <Text numberOfLines={1} className="text-small text-ink-3">
            {handle} · {post.time}
          </Text>
        </View>
        <PostMenu handle={handle} />
      </View>
      {post.body ? <Text className="text-lead">{post.body}</Text> : null}
      {post.preview ? <PostSubject action={post.action} subject={post.subject} preview={post.preview} spark={spark} /> : null}
      <Reactions initial={post.reactions} />
    </Glass>
  );
}
