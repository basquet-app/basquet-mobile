import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { POST_ACTIONS } from "@/constants/post-actions";
import { cn } from "@/lib/cn";
import { atHandle } from "@/lib/identity";
import { getBasket } from "@/services/catalog";
import type { Post } from "@/types/social";
import { PostMenu } from "./PostMenu";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";

// A post: who, what they did (verb and avatar badge) and when, their note, the basket or stock as an inset card, then reactions.
export function PostCard({ post }: { post: Post }) {
  const handle = atHandle(post.author.handle);
  const a = POST_ACTIONS[post.action] ?? POST_ACTIONS.Copied;
  const spark = post.subject.type === "basket" ? getBasket(post.subject.id)?.spark : undefined;
  return (
    <Glass className="gap-3.5 p-4">
      <View className="flex-row items-center gap-3">
        <View>
          <Avatar name={post.author.name} size="lg" />
          <View className={cn("absolute -right-1 -bottom-1 size-5 items-center justify-center rounded-full border-2 border-surface", a.badge)}>
            <Icon name={a.icon} size={10} strokeWidth={3} className={a.badgeInk} />
          </View>
        </View>
        <View className="min-w-0 flex-1">
          <Text numberOfLines={1} className="font-semibold">
            {post.author.name}
          </Text>
          <Text numberOfLines={1} className="text-small text-ink-3">
            <Text className={cn("text-small font-semibold", a.ink)}>{post.action}</Text> · {handle} · {post.time}
          </Text>
        </View>
        <PostMenu handle={handle} />
      </View>
      {post.body ? <Text className="text-lead">{post.body}</Text> : null}
      {post.preview ? <PostSubject subject={post.subject} preview={post.preview} spark={spark} /> : null}
      <Reactions initial={post.reactions} />
    </Glass>
  );
}
