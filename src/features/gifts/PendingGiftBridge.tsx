import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { takePendingGift } from "@/lib/pending-gift";

// A new account opened from a gift link goes through welcome first; once it has a handle, this returns it to the gift.
// Only the moment the handle arrives counts: existing accounts land back on the gift screen when sign-in closes.
export function PendingGiftBridge({ named }: { named: boolean }) {
  const router = useRouter();
  const was = useRef(named);
  useEffect(() => {
    if (named && !was.current) {
      const code = takePendingGift();
      if (code) router.push(`/claim/${code}`);
    }
    was.current = named;
  }, [named, router]);
  return null;
}
