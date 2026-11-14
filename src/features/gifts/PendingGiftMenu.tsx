import * as Clipboard from "expo-clipboard";
import { Alert, Share } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { formatUsd } from "@/lib/format";
import { giftUrl } from "@/lib/share";
import { useCancelGift } from "@/services/gifts";
import type { SentGift } from "@/types/gift";

// A waiting gift: send its link again, copy it, or take the gift back (asked twice, since the link stops working).
export function PendingGiftMenu({ gift }: { gift: SentGift }) {
  const toast = useToast();
  const cancelGift = useCancelGift();
  const link = giftUrl(gift.code);
  const gift$ = `${formatUsd(gift.amount)} of ${gift.basketName}`;

  const cancel = () =>
    Alert.alert("Cancel this gift?", `${formatUsd(gift.amount)} comes back to your balance and the link stops working.`, [
      { text: "Keep it", style: "cancel" },
      {
        text: "Cancel gift",
        style: "destructive",
        onPress: () =>
          cancelGift(gift.id)
            .then(() => toast({ kind: "ok", title: "Gift cancelled", description: `${formatUsd(gift.amount)} is back in your balance.` }))
            .catch((e: Error) => toast({ kind: "err", title: "Couldn’t cancel this gift", description: e.message })),
      },
    ]);

  const open = () =>
    Alert.alert(gift$, "Still waiting to be claimed.", [
      { text: "Send the link again", onPress: () => Share.share({ message: `A gift of ${gift$} on Basquet`, url: link }) },
      { text: "Copy link", onPress: () => (Clipboard.setStringAsync(link), toast({ kind: "ok", title: "Gift link copied" })) },
      { text: "Cancel gift", style: "destructive", onPress: cancel },
      { text: "Close", style: "cancel" },
    ]);

  return (
    <Button size="sm" variant="tertiary" onPress={open}>
      Remind
    </Button>
  );
}
