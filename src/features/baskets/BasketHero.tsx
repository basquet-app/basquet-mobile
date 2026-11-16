import type { ReactNode } from "react";
import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { HolderCount } from "@/components/market/HolderCount";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import { isCurated } from "@/lib/curated";
import type { Basket } from "@/types/basket";

// Figma basket header: every logo with its tags, name (with an optional badge beside it, like Rebalance needed), idea, who made
// it, and friends who hold it.
export function BasketHero({ basket, badge }: { basket: Basket; badge?: ReactNode }) {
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
        </View>
      </View>
      <View className="flex-row flex-wrap items-center gap-x-3 gap-y-2">
        <Text className="text-page font-semibold">{basket.name}</Text>
        {badge}
      </View>
      {basket.description ? <Text className="text-lead text-ink-2">{basket.description}</Text> : null}
      {/* Curated baskets are Basquet's own, so naming the maker only matters for people's baskets. */}
      {isCurated(basket) ? (
        <HolderCount count={basket.holders} />
      ) : (
        <View className="flex-row items-center gap-2">
          <Avatar name={basket.curator.name} src={basket.curator.avatar} size="sm" />
          <HolderCount count={basket.holders} lead={`Made by ${atHandle(basket.curator.handle)}`} className="min-w-0 flex-1" />
        </View>
      )}
      <FriendsHolding basketId={basket.id} except={basket.curator.handle} />
    </View>
  );
}
