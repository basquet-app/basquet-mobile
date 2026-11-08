import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusView } from "@/components/dialogs/StatusView";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { GIFT_BASKET_IDS } from "@/constants/gifts";
import { GiftForm, type SentSummary } from "@/features/gifts/GiftForm";
import { formatUsd } from "@/lib/format";
import { getBasketsByIds } from "@/services/catalog";

// Send-a-gift sheet, opened from anywhere (?basketId, ?to prefill it), then the sent screen in the same sheet.
export default function GiftSheet() {
  const router = useRouter();
  const toast = useToast();
  const { basketId, to } = useLocalSearchParams<{ basketId?: string; to?: string }>();
  const [sent, setSent] = useState<SentSummary | null>(null);
  const ids = basketId && !GIFT_BASKET_IDS.includes(basketId) ? [basketId, ...GIFT_BASKET_IDS] : GIFT_BASKET_IDS;

  if (!sent) return <GiftForm baskets={getBasketsByIds(ids)} initialBasketId={basketId} initialTo={to} onSent={setSent} />;
  return (
    <StatusView
      kind="ok"
      icon="gift"
      title={`Gift sent to ${sent.to}`}
      description={`We’ll let you know when they claim it. If it isn’t claimed in 30 days, the ${formatUsd(sent.amount)} comes back to you.`}
      details={[
        { label: "Gift", value: `${formatUsd(sent.amount)} of ${sent.basketName}` },
        { label: "Expires", value: "In 30 days" },
      ]}
      actions={
        <>
          <Button size="lg" icon="share" onPress={() => toast({ kind: "ok", title: "Gift link copied" })}>
            Share gift link
          </Button>
          <Button size="lg" variant="tertiary" onPress={() => router.back()}>
            Done
          </Button>
        </>
      }
    />
  );
}
