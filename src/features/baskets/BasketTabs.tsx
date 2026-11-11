import { Fragment, useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { basketStocks, useStocks } from "@/services/catalog";
import { useHeldValue } from "@/services/portfolio";
import type { Basket } from "@/types/basket";
import { BasketFeed } from "./BasketFeed";
import { BasketStockRow } from "./BasketStockRow";

const TABS = ["What’s inside", "Feed"];

// The web BasketTabs: What's inside (each stock sellable once you own the basket) and Feed share one spot under the chart, switched by pills.
export function BasketTabs({ basket }: { basket: Basket }) {
  const [tab, setTab] = useState(TABS[0]);
  const stocks = useStocks();
  const router = useRouter();
  const held = useHeldValue(basket.id);
  const sell = (ticker: string) => router.push({ pathname: "/buy/[id]", params: { id: basket.id, side: "sell", ticker } });
  const weight = (ticker: string) => basket.allocation.find((a) => a.label === ticker)?.weight ?? 0;
  return (
    <View className="gap-3 px-4">
      <SegmentedControl options={TABS} value={tab} onChange={setTab} />
      {tab === TABS[0] ? (
        <View>
          {basketStocks(basket, stocks).map((s, i) => (
            <Fragment key={s.ticker}>
              {/* Hairline starts under the name, like the web's inset divider. */}
              {i > 0 ? <View className="ml-13 h-px bg-line" /> : null}
              <BasketStockRow stock={s} weight={weight(s.ticker)} onSell={held ? () => sell(s.ticker) : undefined} />
            </Fragment>
          ))}
        </View>
      ) : (
        <BasketFeed basket={basket} />
      )}
    </View>
  );
}
