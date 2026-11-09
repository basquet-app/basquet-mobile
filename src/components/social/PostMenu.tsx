import { useToast } from "@/components/toasts/toast-context";
import { GlassMenu } from "@/components/ui/GlassMenu";

// ⋯ on a post: report or block, in the glass menu; same options and toasts as the web menu.
export function PostMenu({ handle }: { handle: string }) {
  const toast = useToast();
  return (
    <GlassMenu
      label="Post options"
      variant="ghost"
      className="-mr-2"
      items={[
        { label: "Report post", icon: "alert", onPress: () => toast({ kind: "ok", title: "Thanks. We’ll review this post." }) },
        { label: `Block ${handle}`, icon: "x", danger: true, onPress: () => toast({ kind: "ok", title: `Blocked ${handle}` }) },
      ]}
    />
  );
}
