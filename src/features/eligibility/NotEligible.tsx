import { useRouter } from "expo-router";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";

// Buying, selling and gifts are closed to US persons; everything else in the app still works.
export function NotEligible({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  return (
    <StatusView
      kind="err"
      icon="lock"
      title="Trading isn’t available for you"
      description="Basquet can’t offer buying, selling or gifts to US persons. You can still explore baskets, follow people and post."
      actions={
        <>
          <Button size="lg" variant="tertiary" onPress={() => router.push("/eligibility")}>
            Confirm where you live
          </Button>
          <Button size="lg" variant="ghost" onPress={onClose}>
            Close
          </Button>
        </>
      }
    />
  );
}
