import { GlassList } from "@/components/layout/GlassList";
import { BasketRowSkeleton } from "@/components/market/BasketRowSkeleton";
import { PostCardSkeleton } from "@/components/social/PostCardSkeleton";
import { SkeletonGroup } from "@/components/ui/Skeleton";

// What a profile tab shows while its list loads: feed cards for Posts, basket rows in one list otherwise.
export function ProfileTabsSkeleton({ posts }: { posts: boolean }) {
  return (
    <SkeletonGroup className="gap-3">
      {posts ? (
        <>
          <PostCardSkeleton />
          <PostCardSkeleton />
        </>
      ) : (
        <GlassList>
          {[0, 1, 2].map((i) => (
            <BasketRowSkeleton key={i} />
          ))}
        </GlassList>
      )}
    </SkeletonGroup>
  );
}
