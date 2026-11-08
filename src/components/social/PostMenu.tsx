import { ActionSheetIOS } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";

// ⋯ on a post: report or block, as a native action sheet; same options and toasts as the web menu.
export function PostMenu({ handle }: { handle: string }) {
  const toast = useToast();
  const open = () =>
    ActionSheetIOS.showActionSheetWithOptions(
      { options: ["Report post", `Block ${handle}`, "Cancel"], destructiveButtonIndex: 1, cancelButtonIndex: 2, userInterfaceStyle: "dark" },
      (i) => {
        if (i === 0) toast({ kind: "ok", title: "Thanks. We’ll review this post." });
        if (i === 1) toast({ kind: "ok", title: `Blocked ${handle}` });
      },
    );
  return <Button variant="ghost" size="sm" icon="more" label="Post options" onPress={open} className="-mr-2" />;
}
