import { guestGated } from "@/features/auth/guest";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { TurnOnTrading } from "@/features/trading/TurnOnTrading";
import { useTradingOff } from "@/services/trading-on";

// The one-time trading approval as its own screen, for actions that aren't on the buy screen; closes itself once it's on.
function TradingScreen() {
  const router = useRouter();
  const off = useTradingOff();
  useEffect(() => {
    if (!off) router.back();
  }, [off, router]);
  return <TurnOnTrading onClose={() => router.back()} />;
}

export default guestGated(TradingScreen);
