import { Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { useTodaysMovers } from "@/services/portfolio";

// Under the balance, why it moved today: the biggest movers in your baskets as small glass chips; each opens its stock page.
export function TodayMovers() {
  const router = useRouter();
  const movers = useTodaysMovers();
  if (!movers.length) return null;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 px-4">
      {movers.map((s) => (
        <Pressable
          key={s.ticker}
          onPress={() => {
            tap();
            router.push({ pathname: "/stock/[ticker]", params: { ticker: s.ticker } });
          }}
          className="flex-row items-center gap-1.5 rounded-full border border-glass-line bg-glass py-1 pr-3 pl-1 active:opacity-80"
        >
          <StockIcon ticker={s.ticker} color={s.color} size={24} />
          <Text className="text-small font-semibold">{s.ticker}</Text>
          <Delta value={s.change} size="sm" />
        </Pressable>
      ))}
    </ScrollView>
  );
}
