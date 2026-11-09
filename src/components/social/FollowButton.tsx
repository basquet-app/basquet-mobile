import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { tap } from "@/lib/haptics";
import { toggleFollow, useFollowing } from "@/services/follows";
import type { Person } from "@/types/person";

type FollowButtonProps = { person: Person; size?: "sm" | "md" | "lg"; className?: string };

// Follow or unfollow someone: lime Follow when you don't, quiet Following when you do.
export function FollowButton({ person, size = "sm", className }: FollowButtonProps) {
  const toast = useToast();
  const following = useFollowing().includes(person.handle);
  const first = person.name.split(" ")[0];
  return (
    <Button
      size={size}
      variant={following ? "tertiary" : "primary"}
      className={className}
      onPress={() => {
        tap();
        const now = toggleFollow(person.handle);
        toast({ kind: "ok", title: now ? `Following ${first}` : `Unfollowed ${first}`, description: now ? "Their trades will show in your Feed." : undefined });
      }}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
}
