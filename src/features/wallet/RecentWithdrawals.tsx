import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Section } from "@/components/layout/Section";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { formatUsd } from "@/lib/format";
import { shortAddress } from "@/lib/identity";
import { timeAgo } from "@/lib/time-ago";
import { useWithdrawals } from "@/services/withdrawals";

const STATUS = { created: "Sending", sent: "Sent", failed: "Failed" } as const;
const SHOWN = 3;

// Under the withdraw form: where you sent money before. Tapping one fills in its address, since most people withdraw to
// the same wallet again. Nothing shows until there is one; the full record is Activity.
export function RecentWithdrawals({ onPick }: { onPick: (address: string) => void }) {
  const items = useWithdrawals().slice(0, SHOWN);
  if (!items.length) return null;
  return (
    <Section title="Recent" className="-mx-4">
      <GlassList radius="lg" className="mx-4">
        {items.map((w) => (
          <GlassRow
            key={w.id}
            icon={<IconChip icon="arrow-up" />}
            title={`To ${shortAddress(w.to)}`}
            detail={`${STATUS[w.status]} · ${timeAgo(w.createdAt)}`}
            onPress={() => onPick(w.to)}
            end={<Text className="text-control font-semibold tabular-nums">{formatUsd(Number(w.amount))}</Text>}
          />
        ))}
      </GlassList>
    </Section>
  );
}
