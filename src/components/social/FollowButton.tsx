import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { tap } from "@/lib/haptics";
import { useFollowing, useToggleFollow } from "@/services/follows";
import type { Person } from "@/types/person";

type FollowButtonProps = { person: Person; size?: "sm" | "md" | "lg"; className?: string };

// Follow or unfollow someone: lime Follow when you don't, quiet Following when you do.
export function FollowButton({ person, size = "sm", className }: FollowButtonProps) {
  const toast = useToast();
  const following = useFollowing().includes(person.handle);
  const toggleFollow = useToggleFollow();
  const first = person.name.split(" ")[0];
  return (
    <Button
      size={size}
      variant={following ? "tertiary" : "primary"}
      className={className}
      onPress={() => {
        tap();
        toggleFollow(person)
          .then((now) => toast({ kind: "ok", title: now ? `Following ${first}` : `Unfollowed ${first}`, description: now ? "Their trades will show in your Feed." : undefined }))
          .catch((e: Error) => toast({ kind: "err", title: "Couldn’t update", description: e.message }));
      }}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
}
