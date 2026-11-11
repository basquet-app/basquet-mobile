import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { useSignOut } from "./useSignOut";

// Shown when you're signed in but your account couldn't be loaded.
export function Offline({ onRetry }: { onRetry: () => void }) {
  const signOut = useSignOut();
  return (
    <StatusView
      kind="err"
      icon="alert"
      title="Can’t reach Basquet"
      description="Check your connection and try again. Your money and baskets are safe."
      actions={
        <>
          <Button size="lg" onPress={onRetry}>
            Try again
          </Button>
          <Button size="lg" variant="ghost" onPress={signOut}>
            Sign out
          </Button>
        </>
      }
    />
  );
}
