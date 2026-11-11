import { useRef, type ComponentRef } from "react";
import * as Sharing from "expo-sharing";
import { View } from "react-native";
import { captureRef } from "react-native-view-shot";
import { ShareCard } from "@/components/market/ShareCard";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import type { Basket } from "@/types/basket";

// The lime share card with a button that snaps it as a picture and opens the share sheet (Messages, Instagram, Photos).
export function ShareCardImage({ basket, handle }: { basket: Basket; handle: string }) {
  const toast = useToast();
  const card = useRef<ComponentRef<typeof View>>(null);
  async function share() {
    try {
      const uri = await captureRef(card, { format: "png", quality: 1, result: "tmpfile" });
      await Sharing.shareAsync(uri, { mimeType: "image/png", UTI: "public.png", dialogTitle: `Share ${basket.name}` });
    } catch {
      toast({ kind: "err", title: "Couldn’t share the picture", description: "Try again in a moment." });
    }
  }
  return (
    <View className="gap-2.5">
      {/* collapsable={false} keeps this a real native view, so it can be captured. */}
      <View ref={card} collapsable={false}>
        <ShareCard basket={basket} handle={handle} />
      </View>
      <Button variant="tertiary" size="sm" icon="share" onPress={share} className="self-center">
        Share as picture
      </Button>
    </View>
  );
}
