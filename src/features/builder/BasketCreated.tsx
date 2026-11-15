import * as Linking from "expo-linking";
import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { ShareCard } from "@/components/market/ShareCard";
import { Pop, Rise } from "@/components/motion/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { useCardShare } from "@/features/share/useCardShare";
import { basketUrl, xIntentUrl } from "@/lib/share";
import type { Basket } from "@/types/basket";

// After New basket: it's live, here's the card people will see, share it (as a picture, or to X) or open it.
export function BasketCreated({ basket, onOpen }: { basket: Basket; onOpen: () => void }) {
  const line = `I made ${basket.name} on Basquet: ${basket.allocation.length} stocks in one basket.`;
  const { cardRef, shareCard } = useCardShare();
  const share = () => Linking.openURL(xIntentUrl(line, basketUrl(basket.id)));
  return (
    <Screen
      backdrop
      header={<View className="pt-safe" />}
      footer={
        <Dock>
          <View className="flex-row gap-2.5">
            <Button size="lg" variant="tertiary" onPress={onOpen} className="flex-1">
              Open basket
            </Button>
            <Button size="lg" variant="tertiary" icon="share" label="Share card" onPress={() => shareCard(line, basketUrl(basket.id))} />
            <Button size="lg" leading={<BrandIcon name="x" size={16} className="text-on-lime" />} onPress={share} className="flex-1">
              Share to X
            </Button>
          </View>
        </Dock>
      }
    >
      <View className="items-center gap-3 px-6 pt-3">
        <Pop>
          <View className="size-18 items-center justify-center rounded-full bg-lime">
            <Icon name="basket" size={30} strokeWidth={2} className="text-on-lime" />
          </View>
        </Pop>
        <Rise step={1} className="items-center gap-3">
          <Text className="text-center text-heading font-semibold">{basket.name} is live</Text>
          <Text className="text-center text-lead text-ink-2">Anyone can find, buy and copy it. Share it so people do.</Text>
        </Rise>
      </View>
      <Rise step={2} className="px-4 pt-5">
        <View ref={cardRef} collapsable={false}>
          <ShareCard basket={basket} />
        </View>
      </Rise>
    </Screen>
  );
}
