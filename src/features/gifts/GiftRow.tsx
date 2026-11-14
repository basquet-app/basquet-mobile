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
  /** For rows whose two buttons need the room; the headline carries the amount instead. */
  hideAmount?: boolean;
};

// One gift in the history: who, which basket, how it's doing since, and what to do next.
export function GiftRow({ person, headline, basketName, items, when, amount, value, pendingNote, action, hideAmount }: GiftRowProps) {
  const gain = value != null ? ((value - amount) / amount) * 100 : null;
  return (
    <View className="flex-row items-center gap-3 py-3.5">
      <Avatar name={person.name} src={person.avatar} />
      <View className="min-w-0 flex-1">
        <Text numberOfLines={1} className="text-control font-semibold">
          {headline}
        </Text>
        <View className="mt-0.5 flex-row items-center gap-1.5">
          {items ? <Spheres items={items} size={20} /> : null}
          <Text numberOfLines={1} className="shrink text-small text-ink-2">
            {basketName} · {when}
          </Text>
        </View>
      </View>
      {hideAmount ? null : (
        <View className="items-end">
          <Text className="text-control font-semibold">{formatUsdShort(amount)}</Text>
          {gain != null ? (
            <Text className={cn("text-small font-medium", gain >= 0 ? "text-up" : "text-down")}>
              {gain >= 0 ? "↑" : "↓"} {formatPct(Math.abs(gain), 1).replace(/^[+-]/, "")} · {formatUsd(value ?? amount)}
            </Text>
          ) : pendingNote ? (
            <Text className="text-small text-ink-3">{pendingNote}</Text>
          ) : null}
        </View>
      )}
      <View className="min-w-22 items-end">{action ?? <Text className="text-small font-medium text-ink-3">Claimed</Text>}</View>
    </View>
  );
}
