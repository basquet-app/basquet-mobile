import { useGoBack } from "@/hooks/useGoBack";
import { guestGated } from "@/features/auth/guest";
import { useEffect } from "react";
import { TurnOnTrading } from "@/features/trading/TurnOnTrading";
import { useTradingOff } from "@/services/trading-on";

// The one-time trading approval as its own screen, for actions that aren't on the buy screen; closes itself once it's on.
function TradingScreen() {
  const goBack = useGoBack();
  const off = useTradingOff();
  useEffect(() => {
    if (!off) goBack();
    // goBack is a fresh function each render; only the approval changing should close the screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [off]);
  return <TurnOnTrading onClose={goBack} />;
}

export default guestGated(TradingScreen);
