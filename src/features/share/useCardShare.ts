import * as Clipboard from "expo-clipboard";
import { useRef, type ComponentRef } from "react";
import { Linking, type View } from "react-native";
import { captureRef } from "react-native-view-shot";
import { useToast } from "@/components/toasts/toast-context";
import { xIntentUrl } from "@/lib/share";

// The two ways to share an on-screen card: post it to X (the link unfurls as the same card there), or copy the card as a
// picture to paste anywhere (Messages, WhatsApp, Instagram).
export function useCardShare() {
  const cardRef = useRef<ComponentRef<typeof View>>(null);
  const toast = useToast();
  const shareToX = async (message: string, url: string | Promise<string>) => {
    await Linking.openURL(xIntentUrl(message, await url));
  };
  const copyImage = async () => {
    const image = cardRef.current ? await captureRef(cardRef, { format: "png", quality: 1, result: "base64" }).catch(() => undefined) : undefined;
    if (!image) return toast({ kind: "err", title: "Couldn’t copy the card" });
    await Clipboard.setImageAsync(image);
    toast({ kind: "ok", title: "Card copied", description: "Paste it into any chat or post." });
  };
  return { cardRef, shareToX, copyImage };
}
