import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Icon } from "@/components/ui/Icon";
import type { AllocationItem } from "@/types/stock";

// The gift's basket logos with a gift badge, at the top of the claim screen.
export function ClaimHero({ items }: { items?: AllocationItem[] }) {
  return (
    <View className="items-center">
      {items ? (
        <View>
          <Spheres items={items} size={44} />
          <View className="absolute -right-2 -bottom-1 size-8 items-center justify-center rounded-full border-2 border-canvas bg-lime">
            <Icon name="gift" size={16} strokeWidth={2} className="text-on-lime" />
          </View>
        </View>
      ) : (
        <View className="size-16 items-center justify-center rounded-full bg-lime">
          <Icon name="gift" size={28} strokeWidth={2} className="text-on-lime" />
        </View>
      )}
    </View>
  );
}
