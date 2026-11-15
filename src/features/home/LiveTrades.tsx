import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { Section } from "@/components/layout/Section";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Delta } from "@/components/ui/Delta";
import { LiveDot } from "@/components/ui/LiveDot";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { useIsGuest } from "@/features/auth/guest";
import { tap } from "@/lib/haptics";
import { useFeedPending, useLiveTrades } from "@/services/social";
import { LiveTradeSkeleton } from "./LiveTradesSkeleton";

// Trades people are making right now; Copy opens Buy for the same basket. Signed out, the rows show without Copy.
export function LiveTrades() {
  const router = useRouter();
  const guest = useIsGuest();
  const trades = useLiveTrades();
  const pending = useFeedPending("everyone");
  if (pending)
    return (
      <Section title="Live" badge={<LiveDot />}>
        <SkeletonGroup>
          <GlassList radius="lg" className="mx-4">
            {[0, 1, 2, 3].map((i) => (
              <LiveTradeSkeleton key={i} />
            ))}
          </GlassList>
        </SkeletonGroup>
      </Section>
    );
  if (!trades.length) return null;
  return (
    <Section title="Live" badge={<LiveDot />}>
      <GlassList radius="lg" className="mx-4">
        {trades.map((t) => (
          <View key={t.id} className="flex-row items-center gap-3 px-4 py-3">
            <Pressable
              accessibilityRole="link"
              onPress={() => {
                tap();
                router.push({ pathname: "/basket/[id]", params: { id: t.subject.id } });
              }}
              className="min-w-0 flex-1 flex-row items-center gap-3 active:opacity-80"
            >
              <Avatar name={t.author.name} src={t.author.avatar} size="md" />
              <View className="min-w-0 flex-1 gap-0.5">
                <Text numberOfLines={1} className="text-control text-ink-2">
                  <Text className="text-control font-semibold">{t.author.name.split(" ")[0]}</Text> {t.action.toLowerCase()}{" "}
                  <Text className="text-control font-semibold">{t.subject.name}</Text>
                </Text>
                <View className="flex-row items-center gap-1.5">
                  {t.preview ? <Spheres items={t.preview.items.slice(0, 3)} size={20} /> : null}
                  {t.preview ? <Delta value={t.preview.returnPct} size="sm" /> : null}
                  <Text className="text-small text-ink-3">· {t.time}</Text>
                </View>
              </View>
            </Pressable>
            {guest ? null : (
              <Button size="sm" variant="tertiary" icon="copy-trade" label={`Copy ${t.subject.name}`} onPress={() => router.push({ pathname: "/buy/[id]", params: { id: t.subject.id } })}>
                Copy
              </Button>
            )}
          </View>
        ))}
      </GlassList>
    </Section>
  );
}
