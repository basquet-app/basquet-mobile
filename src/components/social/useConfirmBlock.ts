import { Alert } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { atHandle } from "@/lib/identity";
import { useSetBlocked } from "@/services/moderation";
import type { Person } from "@/types/person";

// Asks once with a native alert, then blocks and says so; onBlocked lets a profile close itself.
export function useConfirmBlock() {
  const toast = useToast();
  const setBlocked = useSetBlocked();
  return (person: Person, onBlocked?: () => void) =>
    Alert.alert(`Block ${atHandle(person.handle)}?`, "You won’t see each other’s posts, and you’ll stop following each other.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Block",
        style: "destructive",
        onPress: () =>
          setBlocked(person.handle, true)
            .then(() => {
              toast({ kind: "ok", title: `Blocked ${atHandle(person.handle)}` });
              onBlocked?.();
            })
            .catch((e: Error) => toast({ kind: "err", title: "Couldn’t block", description: e.message })),
      },
    ]);
}
