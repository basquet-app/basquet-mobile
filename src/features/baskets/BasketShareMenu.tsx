import { Linking, Share } from "react-native";
import { useRouter } from "expo-router";
import { errorStatus } from "@/api/optional";
import { useToast } from "@/components/toasts/toast-context";
import { GlassMenu } from "@/components/ui/GlassMenu";
import { basketUrl, xIntentUrl } from "@/lib/share";
import { useCopyBasket } from "@/services/builder";
import type { Basket } from "@/types/basket";

// ⋯ on a basket: share the link (system share sheet) or to X, copy the basket as your own, or gift it; same options as the web menu.
export function BasketShareMenu({ basket }: { basket: Basket }) {
  const router = useRouter();
  const toast = useToast();
  const copyBasket = useCopyBasket();
  const copy = () =>
    copyBasket(basket.id)
      .then((copied) => {
        toast({ kind: "ok", title: `Copied ${basket.name}`, description: "It’s yours now, with the same weights." });
        router.push(`/basket/${copied.id}`);
      })
      .catch((e) => toast({ kind: "err", title: "Couldn’t copy the basket", description: errorStatus(e) === 404 ? "Copying isn’t available yet." : e.message }));
  return (
    <GlassMenu
      label="Share, copy or gift basket"
      className="size-11"
      items={[
        { label: "Share link", icon: "share", onPress: () => Share.share({ message: `${basket.name} on Basquet`, url: basketUrl(basket.id) }) },
        { label: "Share to X", icon: "x-logo", onPress: () => Linking.openURL(xIntentUrl(`${basket.name} on Basquet: ${basket.allocation.length} stocks in one basket, from $5.`, basketUrl(basket.id))) },
        { label: "Copy basket", icon: "copy", onPress: copy },
        { label: "Gift this basket", icon: "gift", onPress: () => router.push({ pathname: "/gift", params: { basketId: basket.id } }) },
      ]}
    />
  );
}
