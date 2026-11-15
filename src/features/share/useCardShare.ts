import { useRef, type ComponentRef } from "react";
import { Share, type View } from "react-native";
import { captureRef } from "react-native-view-shot";

// Shares the on-screen card as a picture through the share sheet (Messages, WhatsApp, Instagram…), with the line and link as text.
export function useCardShare() {
  const cardRef = useRef<ComponentRef<typeof View>>(null);
  const share = async (message: string, url: string) => {
    const image = cardRef.current ? await captureRef(cardRef, { format: "png", quality: 1 }).catch(() => undefined) : undefined;
    // No picture (the card isn't on screen, or capture failed): the link alone still goes out.
    await Share.share(image ? { url: image, message: `${message} ${url}` } : { message, url });
  };
  return { cardRef, shareCard: share };
}
