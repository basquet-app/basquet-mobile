import { Pressable, View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Basket } from "@/types/basket";

// One basket choice in the gift sheet, with the lime check when picked.
export function GiftBasketRow({ basket, selected, onSelect }: { basket: Basket; selected: boolean; onSelect: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={() => {
        tap();
        onSelect();
      }}
      className="flex-row items-center gap-3 rounded-md px-2 py-2.5 active:bg-glass"
    >
      <Spheres items={basket.allocation.slice(0, 3)} size={28} />
      <Text numberOfLines={1} className="min-w-0 flex-1 text-control font-semibold">
        {basket.name}
      </Text>
      <Delta value={basket.returnPct} size="sm" />
      <View className={cn("size-5.5 items-center justify-center rounded-full", selected ? "bg-lime" : "border border-ink-3")}>
        {selected ? <Icon name="check" size={13} strokeWidth={2.75} className="text-on-lime" /> : null}
      </View>
    </Pressable>
  );
}
