import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { ShareCard } from "@/components/market/ShareCard";
import { Pop, Rise } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { AppBar } from "@/components/navigation/AppBar";
import { CardShareButtons } from "@/features/share/CardShareButtons";
import { useCardShare } from "@/features/share/useCardShare";
import { basketUrl } from "@/lib/share";
import type { Basket } from "@/types/basket";

// After New basket: it's live, here's the card people will see; copy it as a picture, post it to X, or open the basket.
export function BasketCreated({ basket, onOpen }: { basket: Basket; onOpen: () => void }) {
  const line = `I made ${basket.name} on Basquet: ${basket.allocation.length} stocks in one basket.`;
  const { cardRef, shareToX, copyImage } = useCardShare();
  return (
    <Screen
      backdrop
      header={
        <AppBar
          right={
            <Button variant="ghost" size="sm" onPress={onOpen}>
              Open
            </Button>
          }
        />
      }
      footer={
        <Dock>
          <CardShareButtons onCopy={copyImage} onX={() => shareToX(line, basketUrl(basket.id))} />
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
          <ShareCard basket={basket} noMaker />
        </View>
      </Rise>
    </Screen>
  );
}
