import { useDialog } from "@/components/dialogs/dialog-context";
import { useToast } from "@/components/toasts/toast-context";
import { atHandle } from "@/lib/identity";
import { useReportPost } from "@/services/moderation";
import type { Post } from "@/types/social";
import { useConfirmBlock } from "./useConfirmBlock";

// Press and hold someone else's post to report it or block its author. No button on the card, but always reachable.
export function usePostOptions(post: Post) {
  const toast = useToast();
  const dialog = useDialog();
  const report = useReportPost();
  const confirmBlock = useConfirmBlock();
  const reportPost = () =>
    report(post.id)
      .then(() => toast({ kind: "ok", title: "Thanks for reporting", description: "We’ll review this post." }))
      .catch((e: Error) => toast({ kind: "err", title: "Couldn’t report", description: e.message }));
  return () =>
    dialog({
      title: "Post options",
      buttons: [
      { text: "Report post", onPress: reportPost },
      { text: `Block ${atHandle(post.author.handle)}`, style: "destructive", onPress: () => confirmBlock(post.author) },
      { text: "Cancel", style: "cancel" },
      ],
    });
}
