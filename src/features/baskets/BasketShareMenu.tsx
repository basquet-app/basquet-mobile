import { ActionSheetIOS, Share } from "react-native";
import { useRouter } from "expo-router";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import type { Basket } from "@/types/basket";

// ⋯ on a basket: share the link (native share sheet), copy the basket to edit, or gift it; same options as the web menu.
export function BasketShareMenu({ basket }: { basket: Basket }) {
  const router = useRouter();
  const toast = useToast();
  const open = () =>
    ActionSheetIOS.showActionSheetWithOptions({ options: ["Share link", "Copy basket", "Gift this basket", "Cancel"], cancelButtonIndex: 3, userInterfaceStyle: "dark" }, (i) => {
      if (i === 0) Share.share({ message: `${basket.name} on Basquet`, url: `https://basquet.app/baskets/${basket.id}` });
      if (i === 1) toast({ kind: "ok", title: `Copied ${basket.name}`, description: "Edit it in Build a basket." });
      if (i === 2) router.push({ pathname: "/gift", params: { basketId: basket.id } });
    });
  return <Button variant="tertiary" icon="more" label="Share, copy or gift basket" onPress={open} className="size-11" />;
}
