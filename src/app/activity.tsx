import { EmptyState } from "@/components/ui/EmptyState";
import { useRouter, type Href } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { GlassRowSkeleton } from "@/components/layout/GlassRowSkeleton";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { IconChip } from "@/components/ui/IconChip";
import { SkeletonGroup } from "@/components/ui/Skeleton";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { useActivity } from "@/services/activity";

// Everything that moved your money, opened from the Menu; a row opens its Base transaction, or what it's about.
export default function ActivityScreen() {
  const router = useRouter();
  const { items, loading } = useActivity();
  return (
    <Screen header={<AppBar left={<BackButton />} title="Activity" />} bottom="none" className="px-4">
      {items.length ? (
        <GlassList radius="lg">
          {items.map((item) => (
            <GlassRow
              key={item.id}
              icon={<IconChip icon={item.icon} />}
              title={item.title}
              detail={item.detail}
              // Anything that moved on Base opens its transaction on the block explorer; the rest opens what it's about.
              onPress={item.txUrl ? () => void WebBrowser.openBrowserAsync(item.txUrl as string) : item.href ? () => router.push(item.href as Href) : undefined}
              end={item.amount !== undefined ? <Text className="text-control font-semibold tabular-nums">{formatUsd(item.amount)}</Text> : undefined}
            />
          ))}
        </GlassList>
      ) : loading ? (
        <SkeletonGroup>
          <GlassList radius="lg">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <GlassRowSkeleton key={i} />
            ))}
          </GlassList>
        </SkeletonGroup>
      ) : (
        <EmptyState size="page" icon="swap" title="No activity yet" line="Your buys, sells, gifts, deposits and withdrawals will show up here." action={{ label: "Deposit", onPress: () => router.push("/deposit") }} />
      )}
    </Screen>
  );
}
