import * as Clipboard from "expo-clipboard";
import { Linking } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { SUPPORT_EMAIL } from "@/constants/copy";

// Opens a new email to support. A phone with no mail app set up can't open mailto (it threw, and reached Sentry), so the address
// is copied instead and the person is told where to send it.
export function useContactSupport() {
  const toast = useToast();
  return () =>
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(async () => {
      await Clipboard.setStringAsync(SUPPORT_EMAIL);
      toast({ kind: "ok", title: "Support email copied", description: `No mail app is set up, so paste ${SUPPORT_EMAIL} into any email.` });
    });
}
