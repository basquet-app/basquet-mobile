import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

// Figma basket header: every logo with the Curated and Gas-free tags, name, idea, and who made it.
export function BasketHero({ basket }: { basket: Basket }) {
  return (
    <View className="gap-3 px-4">
      <View className="flex-row items-center justify-between">
        <Spheres items={basket.allocation} size={36} />
        <View className="flex-row gap-1.5">
          {basket.tags?.map((t) => (
            <Tag key={t.label} tone={t.tone}>
              {t.label}
            </Tag>
          ))}
          <Tag icon="zap">Gas-free</Tag>
        </View>
      </View>
      <Text className="text-page font-semibold">{basket.name}</Text>
      <Text className="text-lead text-ink-2">{basket.description}</Text>
      <View className="flex-row items-center gap-2">
        <Avatar name={basket.curator.name} size="sm" />
        <Text className="text-small text-ink-2">
          Made by {atHandle(basket.curator.handle)} · {basket.holders.toLocaleString("en-US")} holders
        </Text>
      </View>
    </View>
  );
}
