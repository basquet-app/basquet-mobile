import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Glass } from "@/components/layout/Glass";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { POST_ACTIONS } from "@/constants/post-actions";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { atHandle } from "@/lib/identity";
import { useBasket } from "@/services/catalog";
import { useFollowing } from "@/services/follows";
import { useCurrentUser } from "@/services/session";
import type { Post } from "@/types/social";
import { FollowButton } from "./FollowButton";
import { PostSubject } from "./PostSubject";
import { Reactions } from "./Reactions";
import { usePostOptions } from "./usePostOptions";

// Press and hold someone else's post to report it or block them.
// A post: who (tap for their profile), what they did and when, Follow if you don't yet, their note, the basket inset, reactions.
export function PostCard({ post, hideFollow }: { post: Post; hideFollow?: boolean }) {
  const router = useRouter();
  const handle = atHandle(post.author.handle);
  const a = POST_ACTIONS[post.action] ?? POST_ACTIONS.Copied;
  const basket = useBasket(post.subject.type === "basket" ? post.subject.id : "");
  const spark = basket?.spark;
  const me = useCurrentUser().handle;
  const following = useFollowing();
  const mine = post.author.handle === me;
  const stranger = !hideFollow && !mine && !following.includes(post.author.handle);
  const options = usePostOptions(post);
  return (
    <Glass className="gap-3.5 p-4">
      <View className="flex-row items-center gap-3">
        <Pressable
          accessibilityRole="link"
          onPress={() => {
            tap();
            router.push({ pathname: "/people/[handle]", params: { handle: post.author.handle } });
          }}
          onLongPress={mine ? undefined : options}
          className="min-w-0 flex-1 flex-row items-center gap-3 active:opacity-80"
        >
          <View>
            <Avatar name={post.author.name} src={post.author.avatar} size="lg" />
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
        </Pressable>
        {stranger ? <FollowButton person={post.author} /> : null}
      </View>
      {post.body ? (
        <Text className="text-lead" onLongPress={mine ? undefined : options} suppressHighlighting>
          {post.body}
        </Text>
      ) : null}
      {post.preview ? <PostSubject subject={post.subject} preview={post.preview} spark={spark} /> : null}
      <Reactions postId={post.id} initial={post.reactions} />
    </Glass>
  );
}
