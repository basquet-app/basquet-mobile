import { View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { GlassRow } from "@/components/layout/GlassRow";
import { Icon } from "@/components/ui/Icon";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import type { ActivityItem } from "@/types/portfolio";

// Orders, withdrawals and deposits open their own detail; gifts open Gifts, as before.
const HAS_DETAIL = /^(order|withdrawal|deposit|fee):/;

export const activityHref = (item: ActivityItem): Href | undefined =>
  HAS_DETAIL.test(item.id) ? (`/activity/${encodeURIComponent(item.id)}` as Href) : (item.href as Href | undefined);

export function ActivityRow({ item }: { item: ActivityItem }) {
  const router = useRouter();
  const href = activityHref(item);
  return (
    <GlassRow
      icon={<IconChip icon={item.icon} />}
      title={item.title}
      detail={item.detail}
      detailClassName={item.pending ? "text-amber" : item.failed ? "text-down" : "text-ink-3"}
      onPress={href ? () => router.push(href) : undefined}
      end={
        <View className="flex-row items-center gap-2">
          {item.amount !== undefined ? (
            <Text className="text-control font-semibold tabular-nums">
              {item.incoming ? "+" : ""}
              {formatUsd(item.amount)}
            </Text>
          ) : null}
          {href ? <Icon name="chevron-right" size={18} className="text-ink-3" /> : null}
        </View>
      }
    />
  );
}
