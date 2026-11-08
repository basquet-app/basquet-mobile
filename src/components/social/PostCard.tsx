import { View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import type { Post } from "@/types/social";
import { PostMenu } from "./PostMenu";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";

// The web ThesisPost on phones: author and time, the note, what they did, reactions.
export function PostCard({ post }: { post: Post }) {
  return (
    <View className="gap-3 py-5">
      <View>
        <View className="flex-row items-center gap-2.5">
          <Avatar name={post.author.name} size="md" />
          <View className="min-w-0 flex-1 flex-row flex-wrap items-baseline gap-x-1.5">
            <Text className="font-semibold">{post.author.name}</Text>
            <Text className="text-small text-ink-3">{post.time}</Text>
          </View>
          <PostMenu handle={atHandle(post.author.handle)} />
        </View>
        {post.body ? <Text className="mt-2 text-lead">{post.body}</Text> : null}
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
      <Reactions initial={post.reactions} />
    </View>
  );
}
