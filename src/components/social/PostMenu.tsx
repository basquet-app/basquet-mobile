import { useToast } from "@/components/toasts/toast-context";
import { GlassMenu } from "@/components/ui/GlassMenu";
import { atHandle } from "@/lib/identity";
import { useReportPost } from "@/services/moderation";
import type { Post } from "@/types/social";
import { useConfirmBlock } from "./useConfirmBlock";

// A quiet ⋯ on someone else's post: report it, or block the person who wrote it.
export function PostMenu({ post }: { post: Post }) {
  const toast = useToast();
  const report = useReportPost();
  const confirmBlock = useConfirmBlock();
  return (
    <GlassMenu
      label="Post options"
      variant="ghost"
      items={[
        {
          label: "Report post",
          icon: "alert",
          onPress: () =>
            report(post.id)
              .then(() => toast({ kind: "ok", title: "Thanks for telling us", description: "We’ll review this post." }))
              .catch((e: Error) => toast({ kind: "err", title: "Couldn’t report", description: e.message })),
        },
        { label: `Block ${atHandle(post.author.handle)}`, icon: "lock", danger: true, onPress: () => confirmBlock(post.author) },
      ]}
    />
  );
}
