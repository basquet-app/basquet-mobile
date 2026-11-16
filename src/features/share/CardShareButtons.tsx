import { View } from "react-native";
import { Button } from "@/components/ui/Button";

// Side by side so the dock stays one row tall: copy the card as a picture, or post it to X.
export function CardShareButtons({ onCopy, onX }: { onCopy: () => void; onX: () => void }) {
  return (
    <View className="flex-row gap-2.5">
      <Button size="lg" variant="tertiary" icon="copy" onPress={onCopy} className="flex-1">
        Copy image
      </Button>
      <Button size="lg" icon="x-logo" onPress={onX} className="flex-1">
        Share to X
      </Button>
    </View>
  );
}
