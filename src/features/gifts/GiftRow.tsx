import type { ReactNode } from "react";
import { View } from "react-native";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { formatPct, formatUsd, formatUsdShort } from "@/lib/format";
import type { Person } from "@/types/person";
import type { AllocationItem } from "@/types/stock";

type GiftRowProps = {
  person: Person;
  headline: string;
  basketName: string;
  items?: AllocationItem[];
  when: string;
  amount: number;
  value?: number;
  pendingNote?: string;
  action?: ReactNode;
};

// One gift in the history, two lines so nothing gets squeezed: who and how much, then the basket and where the gift stands.
export function GiftRow({ person, headline, basketName, items, when, amount, value, pendingNote, action }: GiftRowProps) {
  const gain = value != null ? ((value - amount) / amount) * 100 : null;
  const status =
    gain != null ? (
      <Text className={cn("text-small font-medium", gain >= 0 ? "text-up" : "text-down")}>
        {gain >= 0 ? "↑" : "↓"} {formatPct(Math.abs(gain), 1).replace(/^[+-]/, "")} · {formatUsd(value ?? amount)}
      </Text>
    ) : (
      <Text className="text-small text-ink-3">{pendingNote ?? (action ? when : `Claimed · ${when}`)}</Text>
    );
  return (
    <View className="flex-row items-center gap-3 py-3.5">
      <Avatar name={person.name} src={person.avatar} />
      <View className="min-w-0 flex-1 gap-1">
        <View className="flex-row items-baseline gap-2">
          <Text numberOfLines={1} ellipsizeMode="middle" className="min-w-0 flex-1 text-control font-semibold">
            {headline}
          </Text>
          <Text className="text-control font-semibold tabular-nums">{formatUsdShort(amount)}</Text>
        </View>
        <View className="flex-row items-center gap-1.5">
          {items ? <Spheres items={items} size={20} /> : null}
          <Text numberOfLines={1} className="min-w-0 shrink text-small text-ink-2">
            {basketName}
          </Text>
          <Text className="text-small text-ink-3">·</Text>
          {status}
        </View>
      </View>
      {action ? <View className="items-end">{action}</View> : null}
    </View>
  );
}
