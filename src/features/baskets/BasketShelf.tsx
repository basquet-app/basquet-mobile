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

// One section of the Baskets page: carousel cards with the idea, friends who hold it, stock count and swing under the trend.
export function BasketShelf({ title, baskets, onSeeAll }: BasketShelfProps) {
  if (!baskets.length) return null;
  return (
    <Section title={title} action={{ label: "See all", onPress: onSeeAll }}>
      <Carousel>
        {baskets.map((b) => (
          <BasketMiniCard
            key={b.id}
            basket={b}
            className="w-72"
            headline={<HoldersHeadline count={b.holders} />}
            detail={<Delta value={b.returnPct} period={b.period} size="sm" />}
            footer={
              <View className="gap-3">
                <Text numberOfLines={2} className="text-small text-ink-2">
                  {b.description}
                </Text>
                <FriendsHolding friends={friendsHolding(b.id)} />
                <View className="flex-row items-center justify-between">
                  <Text className="text-small text-ink-3">{b.allocation.length} stocks</Text>
                  {b.swing ? <Tag tone={SWING_TONE[b.swing]}>{`${b.swing} swing`}</Tag> : null}
                </View>
              </View>
            }
          />
        ))}
      </Carousel>
    </Section>
  );
}
