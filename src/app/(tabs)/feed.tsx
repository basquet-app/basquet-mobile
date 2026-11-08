import { Fragment } from "react";
import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { PostCard } from "@/features/feed/PostCard";
import { listPosts } from "@/services/social";

export default function FeedScreen() {
  const posts = listPosts();
  return (
    <Screen header={<MainAppBar title="Feed" />} className="gap-0">
      {posts.map((p, i) => (
        <Fragment key={p.id}>
          {i ? <View className="mx-5 h-px bg-line" /> : null}
          <PostCard post={p} />
        </Fragment>
      ))}
    </Screen>
  );
}
