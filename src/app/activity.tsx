import { useRouter, type Href } from "expo-router";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { useActivity } from "@/services/activity";

// Everything that moved your money, opened from the Menu; a row with a link opens what it's about.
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
              onPress={item.href ? () => router.push(item.href as Href) : undefined}
              end={item.amount !== undefined ? <Text className="text-control font-semibold tabular-nums">{formatUsd(item.amount)}</Text> : undefined}
            />
          ))}
        </GlassList>
      ) : loading ? null : (
        <Text className="py-10 text-center text-ink-2">Your buys, sells, gifts and deposits will show up here.</Text>
      )}
    </Screen>
  );
}
