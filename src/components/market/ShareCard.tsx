import { View } from "react-native";
import { LogoMark } from "@/components/brand/LogoMark";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { isCurated } from "@/lib/curated";
import { formatPct } from "@/lib/format";
import { returnPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";
import { ShareCardGlow } from "./ShareCardGlow";
import { StockIcon, type StockIconSize } from "./StockIcon";

// The top stocks by weight, e.g. "SPCX 40% · TSLA 35% · MSTR 25%".
const mix = (basket: Basket) => {
  const top = basket.allocation.slice(0, 3).map((a) => `${a.label} ${Math.round(a.weight)}%`);
  const more = basket.allocation.length - top.length;
  return [...top, ...(more > 0 ? [`+${more} more`] : [])].join(" · ");
};

// Ball sizes by weight, the design system's 40–72px scale brought down to the phone card.
const BALLS: StockIconSize[] = [24, 28, 32, 36];

// The design system's ShareCard at phone size: the same card the basket link unfurls as on X (glows included), so what you
// see is what you post. `noMaker` leaves out the maker pill, e.g. on your own new basket, where the basket is the subject.
export function ShareCard({ basket, noMaker }: { basket: Basket; noMaker?: boolean }) {
  const up = basket.returnPct >= 0;
  const top = basket.allocation.slice(0, 6);
  const maxW = Math.max(1, ...top.map((a) => a.weight || 1));
  return (
    <View className="w-full gap-6 overflow-hidden rounded-lg border border-glass-line p-5">
      <ShareCardGlow />
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-1.5">
          <LogoMark size={20} />
          <Text className="text-control font-bold">basquet</Text>
        </View>
        {/* Basquet's own baskets don't name a maker, matching the basket page and the X card. */}
        {isCurated(basket) || noMaker ? null : (
          <View className="flex-row items-center gap-1.5 rounded-full border border-glass-line bg-glass-2 py-0.5 pr-2.5 pl-0.5">
            <Avatar name={basket.curator.name} src={basket.curator.avatar} size="sm" />
            <Text className="text-small font-semibold">@{basket.curator.handle}</Text>
          </View>
        )}
      </View>
      <View className="gap-0.5">
        <Text numberOfLines={1} className="text-title font-semibold">
          {basket.name}
        </Text>
        {/* These cards show at happy moments (a buy, a new basket, a gift), so a loss gives way to what's inside. */}
        {up ? (
          <View className="flex-row items-baseline gap-2">
            <Text className="text-amount font-semibold tabular-nums text-up">{formatPct(basket.returnPct, 1)}</Text>
            <Text className="text-small font-semibold text-ink-2">{returnPeriod(basket)}</Text>
          </View>
        ) : (
          <Text numberOfLines={1} className="text-control font-semibold tabular-nums text-ink-2">
            {mix(basket)}
          </Text>
        )}
      </View>
      <View className="flex-row items-end justify-between gap-3">
        <View className="flex-row items-center">
          {top.map((a, i) => (
            <StockIcon
              key={a.label}
              ticker={a.label}
              color={a.color}
              size={BALLS[Math.min(BALLS.length - 1, Math.floor(Math.sqrt((a.weight || 1) / maxW) * BALLS.length))]}
              className={cn("border-2 border-surface", i > 0 && "-ml-2")}
            />
          ))}
        </View>
        <Text className="text-tiny font-semibold text-ink-2">Tokenized stocks on Base</Text>
      </View>
    </View>
  );
}
