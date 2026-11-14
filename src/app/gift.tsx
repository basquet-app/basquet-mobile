import { useGoBack } from "@/hooks/useGoBack";
import { guestGated } from "@/features/auth/guest";
import { useState } from "react";
import { Share } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { NotEligible } from "@/features/eligibility/NotEligible";
import { TurnOnTrading } from "@/features/trading/TurnOnTrading";
import { GiftForm, type SentSummary } from "@/features/gifts/GiftForm";
import { formatUsd } from "@/lib/format";
import { giftUrl } from "@/lib/share";
import { useBaskets } from "@/services/catalog";
import { useEligible } from "@/services/eligibility";
import { useTradingOff } from "@/services/trading-on";

// The picker offers the basket you came from, then a few of the most-held.
const OFFERED = 4;

// Send-a-gift sheet, opened from anywhere (?basketId, ?to prefill it), then the sent screen in the same sheet.
function GiftSheet() {
  const goBack = useGoBack();
  const { basketId, to } = useLocalSearchParams<{ basketId?: string; to?: string }>();
  const [sent, setSent] = useState<SentSummary | null>(null);
  const all = useBaskets();
  const eligible = useEligible();
  const tradingOff = useTradingOff();
  const baskets = [...all.filter((b) => b.id === basketId), ...[...all].sort((a, b) => b.holders - a.holders).filter((b) => b.id !== basketId)].slice(0, OFFERED);

  if (!eligible) return <NotEligible onClose={goBack} />;
  if (tradingOff) return <TurnOnTrading onClose={goBack} />;
  if (!baskets.length) return null;
  if (!sent) return <GiftForm baskets={baskets} initialBasketId={basketId} initialTo={to} onSent={setSent} />;
  return (
    <StatusView
      kind="ok"
      icon="gift"
      title={sent.to === "a link" ? "Your gift link is ready" : `Gift sent to ${sent.to}`}
      description={
        sent.byEmail
          ? "We emailed them a link. Only that email can claim it, within 30 days."
          : `${sent.to === "a link" ? "Anyone with this link can claim it, so send it to one person, not in a public post. " : "We’ll let you know when they claim it. "}If it isn’t claimed in 30 days, the ${formatUsd(sent.amount)} comes back to you.`
      }
      details={[
        { label: "Gift", value: `${formatUsd(sent.amount)} of ${sent.basketName}` },
        { label: "Expires", value: "In 30 days" },
      ]}
      actions={
        <>
          <Button size="lg" icon="share" onPress={() => Share.share({ message: `A gift of ${formatUsd(sent.amount)} of ${sent.basketName} on Basquet`, url: giftUrl(sent.code) })}>
            Share gift link
          </Button>
          <Button size="lg" variant="tertiary" onPress={goBack}>
            Done
          </Button>
        </>
      }
    />
  );
}

export default guestGated(GiftSheet);
