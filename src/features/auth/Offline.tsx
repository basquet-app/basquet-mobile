import { usePrivy } from "@privy-io/expo";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";

// Shown when you're signed in but your account couldn't be loaded.
export function Offline({ onRetry }: { onRetry: () => void }) {
  const { logout } = usePrivy();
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
          <Button size="lg" variant="ghost" onPress={logout}>
            Sign out
          </Button>
        </>
      }
    />
  );
}
