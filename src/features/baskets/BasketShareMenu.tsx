import { Linking, Share } from "react-native";
import { useRouter } from "expo-router";
import { errorStatus } from "@/api/optional";
import { useToast } from "@/components/toasts/toast-context";
import { GlassMenu } from "@/components/ui/GlassMenu";
import { basketUrl, xIntentUrl } from "@/lib/share";
import { useCopyBasket } from "@/services/builder";
import type { Basket } from "@/types/basket";

// ⋯ on a basket: Edit weights (its maker only), share the link or to X, copy the basket as your own, or gift it.
// Signed out it only shares: copying and gifting need an account.
export function BasketShareMenu({ basket, canEdit, guest }: { basket: Basket; canEdit?: boolean; guest?: boolean }) {
  const router = useRouter();
  const toast = useToast();
  const copyBasket = useCopyBasket();
  const copy = () =>
    copyBasket(basket.id)
      .then((copied) => {
        toast({ kind: "ok", title: `Copied ${basket.name}`, description: "It’s in Yours with the same weights." });
        router.push(`/basket/${copied.id}`);
      })
      .catch((e) => toast({ kind: "err", title: "Couldn’t copy the basket", description: errorStatus(e) === 404 ? "Copying isn’t available yet." : e.message }));
  return (
    <GlassMenu
      label={guest ? "Share basket" : "Share, copy or gift basket"}
      className="size-11"
      items={[
        // The maker's own basket: changing its weights lives here, out of the page's way.
        ...(canEdit ? [{ label: "Edit weights", icon: "sliders" as const, onPress: () => router.push({ pathname: "/edit-weights/[id]", params: { id: basket.id } }) }] : []),
        { label: "Share link", icon: "share", onPress: () => Share.share({ message: `${basket.name} on Basquet`, url: basketUrl(basket.id) }) },
        { label: "Share to X", icon: "x-logo", onPress: () => Linking.openURL(xIntentUrl(`${basket.name} on Basquet: ${basket.allocation.length} stocks in one basket, from $5.`, basketUrl(basket.id))) },
        ...(guest
          ? []
          : [
              { label: "Copy basket", icon: "copy" as const, onPress: copy },
              { label: "Gift this basket", icon: "gift" as const, onPress: () => router.push({ pathname: "/gift", params: { basketId: basket.id } }) },
            ]),
      ]}
    />
  );
}
