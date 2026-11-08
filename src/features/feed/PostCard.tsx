import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Post } from "@/types/social";
import { ReactionBar } from "./ReactionBar";

const ACTION_TONE: Record<string, string> = { Bought: "text-up", Sold: "text-down", Copied: "text-sky" };

// A post made when someone buys, sells or copies: who, what, their note and the basket it's about.
export function PostCard({ post }: { post: Post }) {
  const router = useRouter();
  const preview = post.preview;
  return (
    <View className="gap-3 px-5 py-4">
      <View className="flex-row items-center gap-3">
        <Avatar name={post.author.name} size="md" />
        <View className="min-w-0 flex-1">
          <Text numberOfLines={1} className="font-semibold">
            {post.author.name}
          </Text>
          <Text numberOfLines={1} className="text-small text-ink-2">
            <Text className={cn("text-small font-semibold", ACTION_TONE[post.action])}>{post.action}</Text> {post.subject.name} · {post.time}
          </Text>
        </View>
      </View>
      <Text className="text-body leading-6">{post.body}</Text>
      {preview ? (
        <Pressable
          disabled={!preview.href}
          onPress={() => {
            tap();
            if (preview.href) router.push(preview.href as Href);
          }}
          className="flex-row items-center gap-3 rounded-md bg-surface p-3 active:opacity-80"
        >
          <Spheres items={preview.items} size={28} />
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="text-control font-semibold">
              {post.subject.name}
            </Text>
            <Text numberOfLines={1} className="text-small text-ink-2">
              {preview.caption}
            </Text>
          </View>
          <Delta value={preview.returnPct} size="sm" period={preview.period} />
        </Pressable>
      ) : null}
      <ReactionBar initial={post.reactions} />
    </View>
  );
}
