import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

// The web phone BasketHero: logos with the tag on the right, name, description, curator and holders.
export function BasketHero({ basket }: { basket: Basket }) {
  return (
    <View className="gap-3 px-4">
      <View className="flex-row items-center justify-between">
        <Spheres items={basket.allocation} size={32} />
        <View className="flex-row gap-1.5">
          {basket.tags?.map((t) => (
            <Tag key={t.label} tone={t.tone}>
              {t.label}
            </Tag>
          ))}
        </View>
      </View>
      <Text className="text-page font-semibold">{basket.name}</Text>
      <Text className="text-lead text-ink-2">{basket.description}</Text>
      <View className="gap-1">
        <View className="flex-row items-center gap-2">
          <Avatar name={basket.curator.name} size="sm" />
          <Text className="text-small text-ink-2">Made by {atHandle(basket.curator.handle)}</Text>
        </View>
        <Text className="text-small text-ink-2">{basket.holders.toLocaleString("en-US")} holders · Rebalanced every quarter</Text>
      </View>
    </View>
  );
}
