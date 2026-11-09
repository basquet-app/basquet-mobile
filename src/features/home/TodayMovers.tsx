import { Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Section } from "@/components/layout/Section";
import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { todaysMovers } from "@/services/portfolio";

// Why your balance moved today: the biggest movers among the stocks in your baskets, as glass chips.
export function TodayMovers() {
  const router = useRouter();
  return (
    <Section title="Moving today">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 px-4">
        {todaysMovers().map((s) => (
          <Pressable
            key={s.ticker}
            onPress={() => {
              tap();
              router.push("/portfolio");
            }}
            className="flex-row items-center gap-2 rounded-full border border-glass-line bg-glass py-1.5 pr-3.5 pl-1.5 active:opacity-80"
          >
            <StockIcon ticker={s.ticker} color={s.color} size={28} />
            <Text className="text-control font-semibold">{s.ticker}</Text>
            <Delta value={s.change} size="sm" />
          </Pressable>
        ))}
      </ScrollView>
    </Section>
  );
}
