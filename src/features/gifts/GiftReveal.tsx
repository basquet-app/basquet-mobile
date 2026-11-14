import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Pop, Rise } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import type { Person } from "@/types/person";
import type { AllocationItem } from "@/types/stock";

type GiftRevealProps = { from: Person | null; amount: number; basketName: string; items?: AllocationItem[]; message: string | null };

// The gift itself, as a lime card that pops in: who sent it, how much, which basket; then their note in their own bubble.
export function GiftReveal({ from, amount, basketName, items, message }: GiftRevealProps) {
  const sender = from ? `@${from.handle}` : "Someone";
  return (
    <View className="gap-4">
      <Pop>
        <View className="gap-6 overflow-hidden rounded-lg bg-lime p-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <Icon name="gift" size={18} strokeWidth={2} className="text-on-lime" />
              <Text className="text-control font-semibold text-on-lime">A gift for you</Text>
            </View>
            <Text className="text-small font-semibold text-on-lime">From {sender}</Text>
          </View>
          <View className="gap-1">
            <Text className="text-amount font-semibold text-on-lime tabular-nums">{formatUsd(amount)}</Text>
            <View className="flex-row items-center gap-2">
              {items ? <Spheres items={items} size={24} /> : null}
              <Text className="text-lead font-semibold text-on-lime">{basketName}</Text>
            </View>
          </View>
        </View>
      </Pop>
      {message ? (
        <Rise step={1} className="flex-row items-end gap-2.5">
          {from ? <Avatar name={from.name} src={from.avatar} size="md" /> : null}
          <View className="max-w-bubble rounded-lg rounded-bl-sm border border-glass-line bg-glass-2 px-4 py-3">
            <Text className="text-body">{message}</Text>
          </View>
        </Rise>
      ) : null}
    </View>
  );
}
