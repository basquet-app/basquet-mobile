import { useState } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { tap } from "@/lib/haptics";
import { listReceivedGifts } from "@/services/gifts";

// A gift waiting for you, at the top of Home: who sent what, and Claim right there. Hidden once there's nothing to claim.
export function GiftClaimBanner() {
  const router = useRouter();
  const toast = useToast();
  const [claimed, setClaimed] = useState<string[]>([]);
  const gift = listReceivedGifts().find((g) => g.status === "ready" && !claimed.includes(g.id));
  if (!gift) return null;
  return (
    <Pressable
      onPress={() => {
        tap();
        router.push("/gifts");
      }}
      className="mx-4 flex-row items-center gap-3 rounded-lg border border-glass-line bg-glass p-3 pl-4 active:opacity-90"
    >
      <IconChip icon="gift" />
      <View className="min-w-0 flex-1">
        <Text numberOfLines={1} className="text-control font-semibold">
          {atHandle(gift.from.handle)} sent you a gift
        </Text>
        <Text numberOfLines={1} className="text-small text-ink-2">
          {formatUsd(gift.amount)} of {gift.basketName}
        </Text>
      </View>
      <Button
        size="sm"
        onPress={() => {
          setClaimed([...claimed, gift.id]);
          toast({ kind: "ok", title: "Gift claimed", description: `${gift.basketName} is in your portfolio.` });
        }}
      >
        Claim
      </Button>
    </Pressable>
  );
}
