import type { ReactNode } from "react";
import { View } from "react-native";
import { Carousel } from "@/components/layout/Carousel";
import { Section } from "@/components/layout/Section";
import { BasketMiniCard } from "@/components/market/BasketMiniCard";
import { HoldersHeadline } from "@/components/market/HoldersHeadline";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { Delta } from "@/components/ui/Delta";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { SWING_TONE } from "@/constants/swing";
import { friendsHolding } from "@/services/social";
import type { Basket } from "@/types/basket";

type BasketShelfProps = { title: string; baskets: Basket[]; onSeeAll: () => void };

function ShelfCard({ basket, className }: { basket: Basket; className?: string }) {
  return (
    <BasketMiniCard
      basket={basket}
      className={className}
      headline={<HoldersHeadline count={basket.holders} />}
      detail={<Delta value={basket.returnPct} period={basket.period} size="sm" />}
      footer={
        <View className="gap-3">
          <Text numberOfLines={2} className="text-small text-ink-2">
            {basket.description}
          </Text>
          <FriendsHolding friends={friendsHolding(basket.id)} />
          <View className="flex-row items-center justify-between">
            <Text className="text-small text-ink-3">{basket.allocation.length} stocks</Text>
            {basket.swing ? <Tag tone={SWING_TONE[basket.swing]}>{`${basket.swing} swing`}</Tag> : null}
          </View>
        </View>
      }
    />
  );
}

function ShelfRow({ children }: { children: ReactNode }) {
  return <View className="px-4">{children}</View>;
}

// One section of the Baskets page: carousel cards with the idea, friends who hold it, stock count and swing under the trend.
// A single basket fills the row; two or more keep the peekable carousel width.
export function BasketShelf({ title, baskets, onSeeAll }: BasketShelfProps) {
  if (!baskets.length) return null;
  const alone = baskets.length === 1;
  return (
    <Section title={title} action={{ label: "See all", onPress: onSeeAll }}>
      {alone ? (
        <ShelfRow>
          <ShelfCard basket={baskets[0]} className="w-full" />
        </ShelfRow>
      ) : (
        <Carousel>
          {baskets.map((b) => (
            <ShelfCard key={b.id} basket={b} className="w-72" />
          ))}
        </Carousel>
      )}
    </Section>
  );
}
