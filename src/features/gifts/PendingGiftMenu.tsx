import * as Clipboard from "expo-clipboard";
import { Share } from "react-native";
import { useDialog } from "@/components/dialogs/dialog-context";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { formatUsd } from "@/lib/format";
import { giftUrl } from "@/lib/share";
import type { SentGift } from "@/types/gift";

// A waiting gift: send its link again or copy it. A sent gift can't be taken back; it returns to the sender if it expires unclaimed.
export function PendingGiftMenu({ gift }: { gift: SentGift }) {
  const toast = useToast();
  const dialog = useDialog();
  const link = giftUrl(gift.code);
  const gift$ = `${formatUsd(gift.amount)} of ${gift.basketName}`;

  const open = () =>
    dialog({
      title: gift$,
      message: "Still waiting to be claimed.",
      buttons: [
      { text: "Send the link again", onPress: () => Share.share({ message: `A gift of ${gift$} on Basquet`, url: link }) },
      { text: "Copy link", onPress: () => (Clipboard.setStringAsync(link), toast({ kind: "ok", title: "Gift link copied" })) },
      { text: "Close", style: "cancel" },
      ],
    });

  return (
    <Button size="sm" variant="tertiary" icon="more" label="Gift options" onPress={open} />
  );
}
