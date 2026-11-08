import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import type { Post } from "@/types/social";
import { PostMenu } from "./PostMenu";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";

// Figma post card: author, handle and time, what they did, their note, reactions, and the members' views line.
export function PostCard({ post }: { post: Post }) {
  const handle = atHandle(post.author.handle);
  return (
    <Glass className="gap-3 p-4">
      <View className="flex-row items-center gap-2.5">
        <Avatar name={post.author.name} size="md" />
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
      {post.preview ? (
        <PostSubject action={post.action} subject={post.subject} preview={post.preview} />
      ) : (
        <View className="flex-row items-center gap-2 self-start">
          <Icon name={post.subject.type === "stock" ? "trend-up" : "basket"} size={16} className="text-ink-2" />
          <Text className="text-small text-ink-2">
            {post.action} <Text className="text-small font-semibold">{post.subject.name}</Text>
          </Text>
        </View>
      )}
      {post.body ? <Text className="text-lead">{post.body}</Text> : null}
      <Reactions initial={post.reactions} />
      <Text className="text-caption text-ink-3">Not financial advice. Posts are members’ own views.</Text>
    </Glass>
  );
}
