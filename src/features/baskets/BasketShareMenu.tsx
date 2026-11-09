import { Share } from "react-native";
import { useRouter } from "expo-router";
import { useToast } from "@/components/toasts/toast-context";
import { GlassMenu } from "@/components/ui/GlassMenu";
import type { Basket } from "@/types/basket";

// ⋯ on a basket: share the link (system share sheet), copy the basket to edit, or gift it; same options as the web menu.
export function BasketShareMenu({ basket }: { basket: Basket }) {
  const router = useRouter();
  const toast = useToast();
  return (
    <GlassMenu
      label="Share, copy or gift basket"
      className="size-11"
      items={[
        { label: "Share link", icon: "share", onPress: () => Share.share({ message: `${basket.name} on Basquet`, url: `https://basquet.app/baskets/${basket.id}` }) },
        { label: "Copy basket", icon: "copy", onPress: () => toast({ kind: "ok", title: `Copied ${basket.name}`, description: "Edit it in Build a basket." }) },
        { label: "Gift this basket", icon: "gift", onPress: () => router.push({ pathname: "/gift", params: { basketId: basket.id } }) },
      ]}
    />
  );
}
