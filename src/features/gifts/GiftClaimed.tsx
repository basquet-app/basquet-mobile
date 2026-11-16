import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { ShareCard } from "@/components/market/ShareCard";
import { CheckDraw } from "@/components/motion/CheckDraw";
import { CountUp } from "@/components/motion/CountUp";
import { Rise } from "@/components/motion/Reveal";
import { AppBar } from "@/components/navigation/AppBar";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";

type GiftClaimedProps = { amount: number; basketName: string; basket?: Basket; from: Person | null; message?: string | null; pending: boolean; onOpen: () => void; onDone: () => void };

// After claiming: the check, what is now yours, who it's from with their note, and the basket card, like the screen after a buy.
// A claim still settling says so; it shows in Portfolio once it fills.
export function GiftClaimed({ amount, basketName, basket, from, message, pending, onOpen, onDone }: GiftClaimedProps) {
  return (
    <Screen
      backdrop
      header={
        <AppBar
          right={
            <Button variant="ghost" size="sm" onPress={onDone}>
              Done
            </Button>
          }
        />
      }
      footer={
        <Dock>
          <Button size="lg" onPress={onOpen}>
            See your basket
          </Button>
        </Dock>
      }
    >
      <View className="items-center gap-3 px-6 pt-3">
        <CheckDraw />
        <Rise step={1} className="items-center gap-1">
          <CountUp value={amount} format={formatUsd} className="text-amount font-semibold tabular-nums" />
          <Text className="text-center text-heading font-semibold">{`You own ${basketName}`}</Text>
          <Text className="text-center text-lead text-ink-2">{pending ? "It’s being added to your portfolio. It shows there in a moment." : "It’s in your portfolio now."}</Text>
        </Rise>
      </View>
      <View className="gap-5 px-4">
        {from ? (
          <Rise step={2} className="flex-row items-start gap-3 rounded-md border border-glass-line bg-glass px-4 py-3">
            <Avatar name={from.name} src={from.avatar} size="md" />
            <View className="min-w-0 flex-1 gap-0.5">
              <Text className="text-small text-ink-2">{`A gift from ${atHandle(from.handle)}`}</Text>
              {message ? <Text className="text-control">{`“${message}”`}</Text> : <Text className="text-control">{from.name}</Text>}
            </View>
          </Rise>
        ) : null}
        {basket ? (
          <Rise step={3}>
            <ShareCard basket={basket} />
          </Rise>
        ) : null}
      </View>
    </Screen>
  );
}
